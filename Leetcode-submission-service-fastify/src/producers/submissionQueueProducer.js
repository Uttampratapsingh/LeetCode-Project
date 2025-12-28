// Importing the SampleQueue instance which connects to the 'SampleQueue' in Redis
const SubmissionQueue  = require("../queues/submissionQueue");

/**
 * Adds a new job to the SampleQueue with the given name, payload, and priority.
 * 
 * @param name - The name of the job (used to distinguish job handlers).
 * @param payload - The data payload for the job. Should be a key-value object.
 * @param priority - Priority of the job (lower number = higher priority).
 */
module.exports =  async function addJob(payload){
  // Adds the job to the queue with specified parameters
  await SubmissionQueue.add("SubmissionJob", payload) 

  // Log success message after enqueuing
  console.log("Successfully added a new submission job")
}
