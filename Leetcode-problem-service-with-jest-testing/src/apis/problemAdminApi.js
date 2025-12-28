const axiosInstance = require('../../../algocode-submission-service-fastify/src/config/axiosInstance'); // import configured axios instance for making HTTP requests
const {PROBLEM_ADMIN_SERVICE_URL} = require('../../../algocode-problem-service-with-jest-testing/src/config/server.config'); // read base service URL from server configuration
const PROBLEM_ADMIN_API_URL = PROBLEM_ADMIN_SERVICE_URL + '/api/v1'; // construct the API base path for v1 endpoints

async function fetchProblemDetails(problemId){ // async function to fetch details for a single problem by id
    try { // try block to catch and handle errors from the async request

        const uri = `${PROBLEM_ADMIN_API_URL}/problems/${problemId}`; // build the full endpoint URI using the problem id
        const response = await axiosInstance.get(uri); // perform GET request to the problem admin service
        console.log("response from problemAdminApi", response.data); // log the response for debugging purposes
        return response.data; // return the axios response object to the caller
        
    } catch (error) { // catch any error thrown while fetching the problem details
        console.log("something went wrong in fetchProblemDetails of problemAdminApi"); // helpful log message indicating where the error occurred
        throw error; // re-throw the error so upstream callers can handle it
        console.log(error); // note: this line is after throw and will not execute, kept as in original file
    } // end catch
} // end fetchProblemDetails

module.exports = { // export public functions from this module
    fetchProblemDetails // export the fetchProblemDetails function for use in other modules
} // end module.exports