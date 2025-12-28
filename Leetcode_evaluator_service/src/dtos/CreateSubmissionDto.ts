// Importing the `z` object from the Zod library which is used for schema validation
import { z } from 'zod'

// ----------------------------------
// DTO (Data Transfer Object) Pattern
// ----------------------------------

// Traditional way: You could define the DTO interface manually as shown below,
// but you’d need to write separate validation logic (e.g., using custom logic or class-validator).
/*
export interface CreateSubmissionDto {
    userID: string,
    problemID: string,
    code: string,
    language: string,
}
*/

// More modern + type-safe approach using Zod schema inference:
// `CreateSubmissionDto` type is derived directly from the validation schema below.
// This avoids duplication and keeps type and validation in sync.
export type CreateSubmissionDto = z.infer<typeof CreateSubmissionZodSchema>;

// -----------------------------
// Zod Schema for API validation
// -----------------------------
// This schema defines the shape and type of a valid submission object.
// It ensures that when API requests come in, they include all required fields
// of the correct type (all strings in this case).
export const CreateSubmissionZodSchema = z.object({
    userID: z.string(),       // userID must be a string
    problemID: z.string(),    // problemID must be a string
    code: z.string(),         // code must be a string
    language: z.string(),     // language must be a string
})
