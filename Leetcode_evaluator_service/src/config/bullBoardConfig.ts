// src/config/bullBoardConfig.ts

// Importing the main function to set up the Bull Board UI.
import { createBullBoard } from '@bull-board/api'
// Adapter to connect BullMQ queues with Bull Board.
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter'
// Express integration adapter for mounting Bull Board UI as an Express route.
import { ExpressAdapter } from '@bull-board/express'

// Importing the queue that we want to monitor with Bull Board.
import { EvaluationQueue } from '../queues/EvaluationQueue'
import { SampleQueue } from '../queues/sampleQueue'
import { SubmissionQueue } from '../queues/submissionQueue'


// Initializing the Express adapter which will be used to expose the Bull Board UI.
const serverAdapter = new ExpressAdapter()

// Setting the base path for accessing the UI in the browser (e.g., http://localhost:PORT/ui)
serverAdapter.setBasePath('/ui')

// Creating the Bull Board dashboard with the desired queue(s) and mounting it with the Express adapter.
createBullBoard({
  queues: [new BullMQAdapter(SampleQueue),new BullMQAdapter(SubmissionQueue),new BullMQAdapter(EvaluationQueue)], // Adapting the SampleQueue to be displayed on the UI
  serverAdapter,                            // Using the Express adapter for route mounting
})

// Exporting the serverAdapter so it can be used in your main Express app (e.g., to use `app.use('/ui', serverAdapter.getRouter())`)
export { serverAdapter }
