// Defining a TypeScript interface named WorkerResponse
// This interface represents the structure of the response returned by a worker after processing a job

export interface WorkerResponse {
    // 'status' represents the HTTP-like status code indicating success or failure
    // Example: 200 for success, 400 for bad request, 500 for server error
    status: number;

    // 'message' provides a human-readable description of the job outcome
    // Example: "Job completed successfully", "Invalid input", "Processing failed"
    message: string;
}
