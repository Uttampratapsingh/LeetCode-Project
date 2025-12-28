// Import necessary classes from BullMQ
import { Job, Worker } from "bullmq"

// Import Redis connection configuration (used to connect the worker to Redis)
import redisConnection from "../config/redisConfig"
// Import the job class which defines how the 'SampleJob' should be handled
import SubmissionJob from "../jobs/SubmissionJob"
// Import a TypeScript interface that all job classes must follow
import { IJob } from "../types/bullMqJobDefination"
import { SubmissionPayload } from "../types/submissionPayload"

// Export a function that creates a BullMQ Worker for a given queue name
export default function SubmissionWorker(queueName: string): void {
  console.log(`🚀 Starting SubmissionWorker for queue: ${queueName}`)
  
  // Instantiate a new Worker connected to the given queue
  const worker = new Worker(
    queueName, // 👈 The name of the queue to listen to (e.g., "SubmissionQueue")

    // 👇 Job Processor function: runs whenever a new job is added to this queue
    async (job: Job<Record<string, unknown>>) => {
      console.log("🔥 Worker received job:", job.name, "with data:", job.data)

      // Check if the job's name matches "SubmissionJob"
      if (job.name === "SubmissionJob") {
        console.log("✅ Processing SubmissionJob")

        // Create a new instance of the job handler class with job data
        const SubmissionJobInstance: IJob = new SubmissionJob(job.data as Record<string, SubmissionPayload>)

        // Call the handler logic defined in SampleJob class
        await SubmissionJobInstance.handle(job)

        // Return true to signal successful completion
        return true
      } else {
        console.log("❌ Job name doesn't match SubmissionJob, got:", job.name)
      }

      // 🔁 You can add more conditionals for other job types here in the future
    },

    {
      // Redis connection object passed to the worker
      connection: redisConnection
    }
  )

  console.log(`✅ SubmissionWorker initialized and listening for jobs on queue: ${queueName}`)
  
  // Add error handling
  worker.on('completed', (job) => {
    console.log(`✅ Job ${job.id} completed successfully`)
  })

  worker.on('failed', (job, err) => {
    console.log(`❌ Job ${job?.id} failed:`, err.message)
  })

  worker.on('error', (err) => {
    console.log(`❌ Worker error:`, err.message)
  })
}
