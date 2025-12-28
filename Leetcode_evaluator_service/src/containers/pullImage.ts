import Docker from 'dockerode'

// Define and export an asynchronous function named 'pullImage'.
// 'async' is crucial because pulling an image is a network operation that takes time.
export default async function pullImage(imageName: string) {
    // Start a 'try...catch' block for robust error handling.
    // If any part of the code inside 'try' fails unexpectedly, the program
    // will jump to the 'catch' block instead of crashing.
    try {
        // Create a new instance of the Docker class.
        const docker = new Docker()

        //The function will now wait for this Promise
        // to either be 'resolved' (success) or 'rejected' (failure).
        return new Promise((resolve, reject) => {

            docker.pull(imageName, (err: Error, stream: NodeJS.ReadableStream) => {
                // Check if an immediate error occurred when trying to start the pull.
                if (err) {
                    return reject(err)
                }

                // Use a helper function from dockerode's modem to process the stream.
                // The stream sends back JSON objects describing the download progress.
                docker.modem.followProgress(
                    // 1st argument: The stream to process.
                    stream,

                    // 2nd argument: The "onFinished" callback. This function is called ONLY ONCE,
                    // when the entire pull process is complete.
                    (err, response) => (err ? reject(err) : resolve(response)),
                    // IF 'err' exists (the pull failed), THEN call 'reject(err)'.
                    // ELSE (the pull succeeded), call 'resolve(response)'.
                    // This is what ultimately completes our Promise.

                    // 3rd argument: The "onProgress" callback. This function is called
                    // repeatedly every time a new progress update is received.
                    (event) => {
                        // The 'event' object contains details about the current status.
                        // We log the 'status' property to the console to show real-time progress.
                        // (e.g., "Downloading", "Extracting", "Pull complete").
                        console.log(event.status)
                    }
                )
            })
        })
    } catch (error) {
        console.error(`Error pulling image ${imageName}:`, error)
    }
}
