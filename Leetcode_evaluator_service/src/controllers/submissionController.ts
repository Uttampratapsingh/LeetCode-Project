// Importing types for request and response objects from Express.
import { Request, Response } from "express"

// Importing the TypeScript type (DTO) that represents the shape of expected submission data.
import { CreateSubmissionDto } from "../dtos/CreateSubmissionDto"

// This function handles incoming POST requests for adding a submission.
// It extracts and validates the incoming data as per the defined DTO,
// and sends a response back to the client.
export function addSubmission(req: Request, res: Response) {
    // Cast the incoming request body to our expected DTO type.
    // This assumes a validation middleware (e.g., Zod) has already ensured the structure is correct.
    const submissionDto = req.body as CreateSubmissionDto

    // Send a response back with HTTP status 201 (Created),
    // indicating the data was successfully received.
    res.status(201).json({
        success: true,             // Indicates the operation was successful.
        error: {},                 // Placeholder for error info (none in this case).
        message: "Successfully collected the submission",  // Friendly confirmation message.
        data: submissionDto        // Echo the submitted data back to the client.
    })
}
