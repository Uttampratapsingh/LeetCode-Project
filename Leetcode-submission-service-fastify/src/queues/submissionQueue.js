// Importing the Queue class from bullmq to create a job queue
const { Queue } = require('bullmq');

// Importing the Redis connection configuration
const redisConnection = require('../config/redisConfig');

// Creating a new queue named 'SubmissionQueue'
// This queue will use the provided Redis connection to enqueue and manage background jobs
module.exports = new Queue('SubmissionQueue', { connection: redisConnection })
