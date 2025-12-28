const fastify = require('fastify')(
    { 
        logger: true 
    }); // This line imports the Fastify framework and creates an instance of it. The { logger: true } option automatically logs incoming requests and outgoing responses, which is very helpful for debugging.

const serverConfig = require('./config/serverConfig');
const connectToDB = require('./config/dbConfig');
const errorHandler = require('./utils/errorHandlers');

fastify.setErrorHandler(errorHandler); // Set a custom error handler for the Fastify instance to manage errors consistently across the application.
 

const app = require('./app'); // Import the app function from app.js to set up routes and plugins.
const evaluationWorker = require('./workers/evaluationWorker');

fastify.register(app); // Register the entire application logic as a plugin.

fastify.listen({ port: serverConfig.PORT },async (err)=>{
    if(err){
        fastify.log.error(err); // Log any error that occurs during server startup.
        process.exit(1); // Exit the process with a failure code.
    }
    await connectToDB(); // Call the function to connect to the database.

    evaluationWorker("EvaluationQueue"); // Initialize the evaluation worker to start processing jobs from the 'EvaluationQueue'.

    console.log('Connected to MongoDB'); // Log a message indicating successful connection to MongoDB
    console.log(`Server is running on Port ${serverConfig.PORT} `); // Log a message indicating the server is running.
}) 


