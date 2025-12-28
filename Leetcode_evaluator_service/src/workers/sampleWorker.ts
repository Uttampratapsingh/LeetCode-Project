// Import necessary classes from BullMQ
import { Job, Worker } from "bullmq"

// Import Redis connection configuration (used to connect the worker to Redis)
import redisConnection from "../config/redisConfig"
// Import the job class which defines how the 'SampleJob' should be handled
import SampleJob from "../jobs/SampleJob"
// Import a TypeScript interface that all job classes must follow
import { IJob } from "../types/bullMqJobDefination"

// Export a function that creates a BullMQ Worker for a given queue name
export default function SampleWorker(queueName: string) {
  
  // Instantiate a new Worker connected to the given queue
  new Worker(
    queueName, // 👈 The name of the queue to listen to (e.g., "SampleQueue")

    // 👇 Job Processor function: runs whenever a new job is added to this queue
    async (job: Job<Record<string, unknown>>) => {

      // Check if the job's name matches "SampleJob"
      if (job.name === "SampleJob") {

        // Create a new instance of the job handler class with job data
        const sampleJobInstance: IJob = new SampleJob(job.data)

        // Call the handler logic defined in SampleJob class
        await sampleJobInstance.handle(job)

        // Return true to signal successful completion
        return true
      }

      // 🔁 You can add more conditionals for other job types here in the future
    },

    {
      // Redis connection object passed to the worker
      connection: redisConnection
    }
  )
}
