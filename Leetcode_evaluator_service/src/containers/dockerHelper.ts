import DockerStreamOutput from "../types/dockerStreamOutput"
import { DOCKER_STREAM_HEADER_SIZE } from "../utils/constants"

export default function decodeDockerStream(buffer: Buffer): DockerStreamOutput { //It takes one argument, buffer, which is the complete, concatenated raw data received from the Docker log stream.
    let offset = 0 //this variable keeps track of the current position in the buffer while parsing

    //the output that will store the accumulated stdout and stderr output as string
    const output: DockerStreamOutput = {
        stdout: "",
        stderr: ""
    }

    //Loop while offset reachs end of the buffer
    while (offset < buffer.length) {
        //channel is read from the buffer and has value of type of stream
        const typeOfStream = buffer[offset] //This reads the very first byte of the current chunk's header. Based on the Docker stream format, this byte tells us if the upcoming data is for stdout (value will be 1) or stderr (value will be 2).

        //this length variable hold the length of the value 
        //we will read this variable on an offset of 4 bytes from the start of the chunk
        const length = buffer.readUInt32BE(offset+4) //We start reading from the 5th byte (index 4) of the current header, as that's where the size information is stored.

        //as now we have read the header, we can move forward to the value of the chunk
        offset += DOCKER_STREAM_HEADER_SIZE //We've now read all the information we need from the 8-byte header. We move our offset pointer forward by 8 bytes to position it at the beginning of the actual log message.


        if(typeOfStream === 1) {
            //stdout stream
            output.stdout += buffer.toString("utf8", offset, offset + length)
        }else if(typeOfStream === 2){
            //stderr stream
            output.stderr += buffer.toString("utf8", offset, offset + length)
        }

        offset += length //move the offset to next chunk
    }

    return output //return the accumulated output
}