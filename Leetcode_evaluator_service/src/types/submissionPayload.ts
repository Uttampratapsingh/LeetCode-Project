export type SubmissionPayload = {
    code: string; // The code to be executed, typically in a specific programming language
    inputCase: string; // Input data for the code execution, can be used for testing
    language: string; // Programming language of the code (e.g., 'cpp', 'python', etc.)
    outputCase:string; // Expected output data for the given input case, used for validation
    userId?:string; // Optional user identifier associated with the submission
    submissionId?:string; // Optional submission identifier for tracking purposes
}