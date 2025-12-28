// Import the custom BaseError class (your own defined error type)
const BaseError = require("../errors/baseError");

// Import standard HTTP status codes (like 200, 400, 500) from a library
const { StatusCodes } = require('http-status-codes');

// Main error handler function - catches errors and formats the response
function errorHandler(error, request, reply) {
    
    // If the error is a custom error (instance of BaseError)
    if (error instanceof BaseError) {
        // Send back a response with the specific status code and error details
        reply.status(error.statusCode).send({
            success: false,               // Indicates the request failed
            message: error.message,       // Human-readable error message
            error: error.details,         // Extra error details provided
            data: {}                      // Empty data, since this is an error
        });
    } 
    // If the error is NOT a custom BaseError (unexpected error)
    else {
        // Send a generic Internal Server Error response
        reply.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
            success: false,
            message: "something went wrong!",   // Generic error message
            error: error.message || error,      // Try to use error.message if available, else use raw error
            data: {}                            // No data returned
        });
    }
}

// Export this errorHandler so it can be used in other parts of the app
module.exports = errorHandler;
