require('winston-mongodb')

// Import the 'winston' logging library
const winston = require('winston');
const { LOG_DB_URL } = require('./server.config');

const {Writable} = require('stream')
const {logToCosmosDB}=require('../clientapis/cosmosClient')

// Create an array to store transports (where logs will be sent)
const allowedTransport = [];


const customStream=new Writable({
    write(chunk,encoding,callback){
        const message = chunk.toString();
        console.log("Log intercepted in custom transport: ",message)
        logToCosmosDB("error",message);
        callback();
    }
})

const customStreamTransport=new winston.transports.Stream({
    stream:customStream
})

allowedTransport.push(customStreamTransport);


// Add a Console transport to output logs to the terminal
allowedTransport.push(new winston.transports.Console({
    format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }),
        winston.format.printf((log) =>
            `${log.timestamp} [${log.level}]: ${log.message}`
            // Example output: 2025-06-21 22-45-30 [INFO]: Server started on port 3000
        )
    )
}));

// Add a MongoDB transport to log error-level messages in MongoDB
allowedTransport.push(
  new winston.transports.MongoDB({
    level: 'error', // Only log errors and above (error, fatal)
    db: LOG_DB_URL, // MongoDB URI
    collection: 'logs', // Collection where logs will be stored
  })
);

allowedTransport.push(new winston.transports.File({
    filename:'app.log'
}))


// Create a new Winston logger instance
const logger = winston.createLogger({
    // Define how the log messages will be formatted
    format: winston.format.combine(
        // First: Add a timestamp to each log entry, with a custom format
        winston.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'  // Example: 2025-06-21 22-45-30
        }),

        winston.format.errors({ stack: true }), // <- capture stack traces

        // Second: Define how the complete log line should appear
        winston.format.printf((log) =>
            `${log.timestamp} [${log.level.toUpperCase()}]: ${log.message}`
            // Example output: 2025-06-21 22-45-30 [INFO]: Server started on port 3000
        )
    ),

    // Transports are required to determine where logs should be sent
    // In this case, only to the console (you can add files or other transports)
    transports: allowedTransport
});

// Export the configured logger so it can be used in other files
module.exports = logger;
