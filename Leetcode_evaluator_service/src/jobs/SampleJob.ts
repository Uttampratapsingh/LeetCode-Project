import { Job } from "bullmq" // Importing Job type from BullMQ

import { IJob } from "../types/bullMqJobDefination" // Custom interface for job structure

// SampleJob class implements IJob interface to define a standard structure for job handling
export default class SampleJob implements IJob {
    // Job name for identification
    name: string

    // Optional payload data associated with the job
    payload?: Record<string, unknown>

    /**
     * Constructor initializes the job with optional payload.
     * Automatically assigns the class name as the job name.
     * @param payload - Optional job-specific data
     */
    constructor(payload?: Record<string, unknown>) {
        this.payload = payload
        this.name = this.constructor.name // Dynamically assigns the class name as job name
    }

    /**
     * Job handler method to be called when the job is processed.
     * Logs job data and metadata.
     * @param job - Optional Job object from BullMQ
     */
    handle = (job?: Job) => {
        console.log("Handler of the job called")
        console.log(this.payload) // Log the payload passed to constructor

        // If a BullMQ Job instance is provided, log its details
        if (job) {
            console.log(job.name, job.id, job.data)
        }
    }

    /**
     * Method to be called when the job fails.
     * Logs failure message and job ID if available.
     * @param job - Optional Job object from BullMQ
     */
    failed = (job?: Job): void => {
        console.log("Job Failed")

        // Log job ID if job is provided
        if (job) {
            console.log(job.id)
        }
    }
};
