// import Docker from 'dockerode';

// import { TestCases } from '../types/testCases'
import CodeExecutorStrategy, { ExecutionResponse } from '../types/CodeExecutorStrategy'
import { PYTHON_IMAGE } from '../utils/constants'
import createContainer from './containerFactory'
import decodeDockerStream from './dockerHelper'
import pullImage from './pullImage'


class PythonExecutor implements CodeExecutorStrategy {
    async execute(code: string, inputTestCases: string,outputTestCase:string): Promise<ExecutionResponse> {
        const rawLogBuffer:Buffer[] = [] // It will be used to store the raw data "chunks" coming from the Docker container's output stream. Data from streams often arrives in small pieces, not all at once, so we need a place to collect them. A Buffer is a special Node.js object for handling raw binary data.
        // Remove leading indentation from code
        await pullImage(PYTHON_IMAGE) // This function pulls the Docker image we need to run our code. If the image is already present, it will skip this step.
        

        // 1. ✅ DEFINE A SAFE COMMAND
        // This command tells the shell to:
        // - Print the first argument ($1) into test.py
        // - Then, print the second argument ($2) and pipe it as input to the python script
        const command = 'printf "%s" "$1" > test.py && printf "%s" "$2" | python3 test.py'

        // 2. ✅ PASS CODE AND INPUT AS SEPARATE ARGUMENTS
        const pythonDockerContainer = await createContainer(PYTHON_IMAGE,[
            '/bin/sh',
            '-c', 
            command,
            'sh', // Placeholder for the command name ($0)
            code, // This becomes the first argument ($1)
            inputTestCases // This becomes the second argument ($2)
        ])


        // The command is passed as an array: ['/bin/sh', '-c', runCommand]. This tells Docker to start a shell (/bin/sh) and execute the runCommand string (-c) we just built.
        console.log("Initialising a python docker container")
        await pythonDockerContainer.start() //starting/booting the corresponding container
        console.log("started the container")
        const loggerStream = await pythonDockerContainer.logs({ //This method attaches to the container's log output.
            stdout:true,
            stderr:true, //We want to capture both the standard output and any potential errors.
            timestamps:false,
            follow:true, // Whether the logs are streamed or returned as a string This is key. It returns a stream that we can listen to in real-time. If this were false, the command would only return logs after the container has finished running.
        })
        //Attach events on the stream object to start and stop reading
        loggerStream.on('data',(chunk)=>{ //This sets up an event listener. Whenever the loggerStream has a new piece of data for us, it emits a 'data' event.
            rawLogBuffer.push(chunk) //When that happens, we push the chunk of data into our rawLogBuffer array. This way, we collect all the pieces of output from the Docker container.
        }) 

        try {
            const codeResponse : string = await this.fetchDecodedStream(loggerStream,rawLogBuffer) //We call fetchDecodedStream, passing in the loggerStream and the rawLogBuffer we've been filling up. This function will wait until the container has finished running and all output has been collected.
            //Now here, we need to compare the codeResponse with the expected outputTestCase
            if(codeResponse.trim() === outputTestCase.trim()){
                console.log("Test Case Passed")
                return {output:codeResponse,status:"Passed"}
            }else{
                console.log("Test Case Failed")
                return {output:codeResponse,status:"Wrong Answer"}
            }
        } catch (error) {
            if(error === 'Time Limit Exceeded'){
                await pythonDockerContainer.kill() // Kill the container if time limit exceeded
                return {output:`Error: ${error}`,status:"Time Limit Exceeded"}
            }
            return {output:`Error: ${error}`,status:"Error"}
        }finally{
            await pythonDockerContainer.remove() //This is very important for hygiene. After we have the output, we no longer need the container. This command tells Docker to completely remove it, freeing up system resources.
        }
    }
    //todo-> move to the docker helper util
    fetchDecodedStream(loggerStream : NodeJS.ReadableStream,rawLogBuffer: Buffer[]) : Promise<string>{
        return new Promise((res,rej) => { // We create a Promise and await it. This effectively pauses the runPython function at this line. The function will only continue when the promise's res (resolve) function is called.
            
            const timeout = setTimeout(()=>{
                console.log("Timeout called")
                rej('Time Limit Exceeded')
                },2000)


            
            loggerStream.on('end', () => { //We set up another event listener, this time for the 'end' event. The stream emits this event when the container's process has finished and there is no more data to send.
                clearTimeout(timeout) // Clear the timeout when the stream ends
                console.log(rawLogBuffer)
                const completeBuffer = Buffer.concat(rawLogBuffer) //All the small chunks we collected in rawLogBuffer are now stitched together into a single Buffer.
                const decodedStream = decodeDockerStream(completeBuffer) //We pass this complete Buffer to decodeDockerStream, which decodes it into a more usable format (like a string).
                console.log("Decoded Stream: ", decodedStream)
                console.log("Stdout: ", decodedStream.stdout)
                if(decodedStream.stderr){ //Finally, we call res(decodedStream), which resolves the promise we created earlier. This means the runPython function can now continue executing after this point.
                    rej(decodedStream.stderr) // If there was an error output, we reject the promise with that error message.
                }else{
                    res(decodedStream.stdout) // If everything went fine, we resolve the promise with the standard output.
                }
            })
        })
    }
}

export default PythonExecutor