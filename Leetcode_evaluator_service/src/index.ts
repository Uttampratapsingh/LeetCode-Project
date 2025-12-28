// Import necessary modules
import bodyParser from 'body-parser' // Middleware to parse different body formats like JSON, text, URL-encoded
import express, { Express } from 'express' // Express is the web framework; Express type for typing the app

// Import custom configurations and components
import { serverAdapter } from './config/bullBoardConfig' // Bull Board UI adapter for monitoring queues
import serverConfig from './config/serverConfig' // Server config (e.g., port and other env variables)
// import runCpp from './containers/runCppDocker'
// import sampleQueueProducer from './producers/sampleQueueProducer' // Function to produce jobs for the queue
// import  submissionQueueProducer  from './producers/submissionQueueProducer'
import apiRouter from './routes' // Main API routes file (aggregates all route handlers)
import { submission_queue } from './utils/constants'
import SampleWorker from './workers/sampleWorker' // Worker function that processes jobs from the queue
import SubmissionWorker from './workers/submissionWorker'

// Initialize the Express app
const app: Express = express()

// =====================
// MIDDLEWARE SETUP
// =====================

// Parse URL-encoded form data (like from HTML forms)
app.use(bodyParser.urlencoded())

// Parse raw text/plain request bodies (not common, but useful in some APIs)
app.use(bodyParser.text())

// Parse incoming JSON request bodies (most common for APIs)
app.use(bodyParser.json())


// =====================
// ROUTES
// =====================

// All API endpoints are prefixed with /api (e.g., /api/jobs)
app.use('/api', apiRouter)

// Mount the Bull Board UI at /ui (useful for monitoring job queues)
app.use('/ui', serverAdapter.getRouter())


// =====================
// SERVER START
// =====================

// Start the server and listen on the configured port
app.listen(serverConfig.PORT, () => {
    console.log(`✅ Server started at Port: ${serverConfig.PORT}`)

    // Start the worker to listen for jobs on 'SampleQueue'
    SampleWorker('SampleQueue')
    SubmissionWorker(submission_queue)

   // Add a job to the queue named 'SampleJob' with a delay of 5 seconds
    // sampleQueueProducer('SampleJob', {
    //     name: 'Uttam',
    //     company: 'CapsAI',
    //     position: 'Frontend dev',
    //     loction: 'Remote'  // Typo: should be 'location'
    // }, 5) // delay of 5 seconds

    // // Add another job with lower delay (1 second)
    // sampleQueueProducer('SampleJob', {
    //     name: 'Kulsresth',
    //     company: 'Solar',
    //     position: 'Frontend dev',
    //     loction: 'Remote'  // Typo: should be 'location'
    // }, 1) // delay of 1 second

    
    
    // const userCode=`
    // class Solution{
    //     public:
    //     vector<int> permute(){
    //         vector<int>result;
    //         result.push_back(10);
    //         return result;
    //         }
    //         };
    //         `
            
    // const code = `
    // #include <iostream>
    // using namespace std;
    // #include <vector>
    // #include <algorithm>
    // #include<stdio.h>

    // ${userCode}

    // int main() {
    //     Solution s;
    //     vector<int> result = s.permute();
    //     for(int x : result){
    //         cout << x << " ";}
    //         cout << endl;
    //         return 0;
    //         }
        
    //     `
    // const inputCase = `10`
    // submissionQueueProducer({"1234" : {
    //     language: "CPP",
    //     inputCase,
    //     code
    // }})
    // runCpp(code,inputCase)
})
