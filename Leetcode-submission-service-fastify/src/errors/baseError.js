// Define a custom error class called BaseError that extends the 'built-in Error class'
class BaseError extends Error {
    
    // The constructor accepts four parameters when creating a new error
    constructor(name, statusCode, description, details) {
        // Call the 'parent Error class constructor' with the error message (description)
        super(description);

        // Set the name of the error (e.g., "ValidationError", "DatabaseError")
        this.name = name;

        // Store the HTTP status code (e.g., 400, 404, 500) for the error
        this.statusCode = statusCode;

        // Store additional details (optional) that give more context about the error
        this.details = details;
    }
}

// Export the BaseError class so it can be used in other files
module.exports = BaseError;
