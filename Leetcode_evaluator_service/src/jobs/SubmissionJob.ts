import { Job } from "bullmq" // Importing Job type from BullMQ

import evaluationQueueProducer from "../producers/evaluationQueueProducer"
import { IJob } from "../types/bullMqJobDefination" // Custom interface for job structure
import { ExecutionResponse } from "../types/CodeExecutorStrategy"
import { SubmissionPayload } from "../types/submissionPayload"
import createExecutor from "../utils/ExecutorFactory"

// SampleJob class implements IJob interface to define a standard structure for job handling
export default class SubmissionJob implements IJob {
    // Job name for identification
    name: string

    // Optional payload data associated with the job
    payload?: Record<string, SubmissionPayload>

    /**
     * Constructor initializes the job with optional payload.
     * Automatically assigns the class name as the job name.
     * @param payload - Optional job-specific data
     */
    constructor(payload?: Record<string, SubmissionPayload>) {
        this.payload = payload
        this.name = this.constructor.name // Dynamically assigns the class name as job name
    }

    /**
     * Job handler method to be called when the job is processed.
     * Logs job data and metadata.
     * @param job - Optional Job object from BullMQ
     */
    handle = async (job?: Job) => {
        // If a BullMQ Job instance is provided and payload exists, log its details
        if (job && this.payload) {
            const key = Object.keys(this.payload)[0]
            const codeLanguage = this.payload[key].language
            const code = this.payload[key].code
            const inputTestCase = this.payload[key].inputCase
            const outputTestCase = this.payload[key].outputCase
            const strategy = createExecutor(codeLanguage)
            if(strategy!==null){
                const response : ExecutionResponse = await strategy.execute(code,inputTestCase,outputTestCase)
                // Now here push the response to the evaluation queue
                evaluationQueueProducer({response,userId:this.payload[key].userId,submissionId:this.payload[key].submissionId})
                console.log("Execution Response: ",response)
                if(response.status==="Passed"){
                    console.log("✅ Job completed successfully:")
                    console.log("Test Case Passed")
                }else if(response.status==="Wrong Answer"){
                    console.log("❌ Job completed but with Wrong Answer:")
                    console.log("Test Case Failed")
                }else{
                    console.log("❌ Job failed with error:")
                }
            }
        } else {
            console.log("❌ Missing job or payload:", { hasJob: !!job, hasPayload: !!this.payload })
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
