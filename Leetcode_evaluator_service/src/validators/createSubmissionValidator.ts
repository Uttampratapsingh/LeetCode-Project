// Importing types from Express to type the request, response, and next function
import { NextFunction, Request, Response } from "express"
// Importing ZodSchema type from the 'zod' validation library
import { ZodSchema } from "zod"

// Importing the DTO interface to type the expected structure of submission data
import { CreateSubmissionDto } from "../dtos/CreateSubmissionDto"

// This function returns an Express middleware that validates the request body using the provided Zod schema
export const validateCreateSubmissionDto = (
    schema: ZodSchema<CreateSubmissionDto> // The Zod schema representing expected request body structure
) => (
    req: Request,                          // The incoming HTTP request
    res: Response,                         // The HTTP response object to send response if validation fails
    next: NextFunction                     // The next middleware/controller in the chain
) => {
    try {
        // Attempt to parse and validate the request body using the provided schema
        schema.parse({
            ...req.body                    // Spread operator ensures all request body fields are passed
        })

        // If validation passes, proceed to the next middleware or controller
        next()
    } catch (error) {
        // If validation fails, log the error to the console for debugging
        console.log(error)

        // Respond with 400 Bad Request if validation fails
        res.status(400).json({
            message: "Bad Request",
        })
    }
}
