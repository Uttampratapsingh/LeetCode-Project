// Importing the ioredis package to create a Redis client instance.
const Redis = require('ioredis');

// Importing Redis-related configurations like host and port from a central config file.
const serverConfig = require('./serverConfig');

// Creating a configuration object for Redis connection.
const redisConfig = {
    port: serverConfig.REDIS_PORT,              // Redis server port (e.g., 6379)
    host: serverConfig.REDIS_HOST,              // Redis server host (e.g., 'localhost' or '127.0.0.1')
    maxRetriesPerRequest: null                  // Disables retry limit for Redis commands (useful for long-running jobs)
}

// Creating a new Redis connection instance using the configuration defined above.
const redisConnection = new Redis(redisConfig)

// Exporting the Redis connection so that it can be reused throughout the project 
// (e.g., in queues, workers, or anywhere Redis is needed).
module.exports =  redisConnection;
