const { Worker } = require('bullmq');
const axios = require('axios');
const redisConnection = require('../config/redisConfig');
const SubmissionRepository = require('../repository/submissionRepository');

function evaluationWorker() { // Function to create and return a BullMQ worker for processing evaluation jobs
  return new Worker( // Create a new Worker instance
    'EvaluationQueue', // Name of the queue to process jobs from
    async (job) => {
      console.log(
        `Processing job ${job.id} of type ${job.name} with data:`,
        job.data
      );

      if (job.name === 'EvaluationJob') {
        const response = await axios.post(
          'http://localhost:3003/sendPayload',
          {
            userId: job.data.userId,
            payload: job.data, 
          }
        );

        const submissionRepository = new SubmissionRepository();
        const evaluationStatus = job.data.response.status;
        let dbStatus = 'RE';

        if(evaluationStatus === 'Passed') {
            dbStatus = 'Success';
        } else if(evaluationStatus === 'Wrong Answer') {
            dbStatus = 'WA';
        }else if(evaluationStatus === 'Time Limit Exceeded') {
            dbStatus = 'TLE';
        }else if(evaluationStatus === 'Error') {
            dbStatus = 'SLE';
        }

        await submissionRepository.updateSubmission(job.data.submissionId, { status: dbStatus });

        console.log('Evaluator response:', response.data);
        return response.data;
      }
    },
    {
      connection: redisConnection,
    }
  );
}

module.exports = evaluationWorker;
