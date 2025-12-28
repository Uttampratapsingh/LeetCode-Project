// Importing the SampleQueue instance which connects to the 'SampleQueue' in Redis
import { EvaluationQueue } from "../queues/EvaluationQueue" 

/**
 * Adds a new job to the SampleQueue with the given name, payload, and priority.
 * 
 * @param name - The name of the job (used to distinguish job handlers).
 * @param payload - The data payload for the job. Should be a key-value object.
 * @param priority - Priority of the job (lower number = higher priority).
 */
export default async function addJob(
  payload: Record<string, unknown>,
): Promise<void> {
  // Adds the job to the queue with specified parameters
  await EvaluationQueue.add("EvaluationJob", payload)

  // Log success message after enqueuing
  console.log("Successfully added a new evaluation job")
}
