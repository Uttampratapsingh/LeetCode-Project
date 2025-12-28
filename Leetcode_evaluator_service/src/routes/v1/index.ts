// Importing express to create a router
import express from 'express'

// Importing a simple controller function to check API health
import { pingCheck } from '../../controllers/pingControllers'
// Importing the Zod schema that defines and validates the structure of the submission DTO
import { CreateSubmissionZodSchema } from '../../dtos/CreateSubmissionDto'
// Importing the middleware that validates the incoming request using the Zod schema
import { validateCreateSubmissionDto } from '../../validators/createSubmissionValidator'
// Importing the router that handles all submission-related endpoints (like POST /)
import submissonRouter from './submissionRouter'

// Creating a new router for API version v1
const v1Router = express.Router()

// Route group: All routes under `/submissions`
// - First applies a validation middleware to check if the request body matches the expected DTO schema
// - Then forwards the request to `submissonRouter` for further handling
v1Router.use(
  '/submissions',
  validateCreateSubmissionDto(CreateSubmissionZodSchema),
  submissonRouter
)

// Simple GET endpoint `/ping` to check if the server is alive (used for health checks)
v1Router.get('/ping', pingCheck)

// Exporting the v1 router to be used in the main `apiRouter`
export default v1Router
