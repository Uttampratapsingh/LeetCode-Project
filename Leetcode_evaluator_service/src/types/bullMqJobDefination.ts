// Importing the Job type from BullMQ to define the shape of job objects used in the queue
import { Job } from "bullmq"

// Defining a TypeScript interface named IJob that represents a job definition
export interface IJob {
    // A string representing the name of the job (used to identify the job type)
    name: string;

    // Optional payload object that carries job-specific data
    // The payload is a record with string keys and values of any unknown type
    payload?: Record<string, unknown>;

    // Method to handle the execution logic of the job
    // Takes an optional Job object as a parameter
    handle: (job?: Job) => void;

    // Method to handle job failure logic (e.g., logging, retry, alerting)
    // Takes an optional Job object as a parameter
    failed: (job?: Job) => void;
}
