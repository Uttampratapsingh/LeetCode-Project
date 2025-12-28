// Importing the Queue class from bullmq to create a job queue
import { Queue } from "bullmq"

// Importing the Redis connection configuration
import redisConnection from "../config/redisConfig"

// Creating a new queue named 'SampleQueue'
// This queue will use the provided Redis connection to enqueue and manage background jobs
export const SampleQueue = new Queue('SampleQueue', { connection: redisConnection })
