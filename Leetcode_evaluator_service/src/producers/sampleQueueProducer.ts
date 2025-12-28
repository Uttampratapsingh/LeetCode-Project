// Importing the SampleQueue instance which connects to the 'SampleQueue' in Redis
import { SampleQueue } from "../queues/sampleQueue"

/**
 * Adds a new job to the SampleQueue with the given name, payload, and priority.
 * 
 * @param name - The name of the job (used to distinguish job handlers).
 * @param payload - The data payload for the job. Should be a key-value object.
 * @param priority - Priority of the job (lower number = higher priority).
 */
export default async function addJob(
  name: string,
  payload: Record<string, unknown>,
  priority: number
): Promise<void> {
  // Adds the job to the queue with specified parameters
  await SampleQueue.add(name, payload, { priority })

  // Log success message after enqueuing
  console.log("Successfully added a new job")
}
