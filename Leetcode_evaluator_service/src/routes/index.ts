// Importing Express to create a router
import express from 'express'

// Importing the version 1 API routes (v1Router)
import v1Router from './v1'

// Creating a new router instance to group all API routes
const apiRouter = express.Router()

// Mounting v1Router under the path '/v1'
// So any route like '/api/v1/...' will be handled by v1Router
apiRouter.use('/v1', v1Router)

// Exporting the main API router so it can be mounted on the app (in server.ts or index.ts)
export default apiRouter
