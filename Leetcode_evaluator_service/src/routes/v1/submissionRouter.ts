// Importing Router from Express to define route handlers
import { Router } from 'express'

// Importing the controller function that will handle submission creation
import { addSubmission } from '../../controllers/submissionController'

// Creating a new router instance for submission-related routes
const submissionRouter = Router()

// Define a POST route at the root path '/' of this router
// This will handle incoming submission creation requests
// The actual logic is inside the addSubmission controller
submissionRouter.post('/', addSubmission)

// Exporting the router so it can be used in the main API routing module (like v1Router)
export default submissionRouter
