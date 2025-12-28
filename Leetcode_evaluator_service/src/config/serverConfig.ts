// Importing dotenv to load environment variables from a .env file into process.env
import dotenv from 'dotenv'

// Load the environment variables from the .env file as early as possible
dotenv.config()

// Exporting a configuration object that holds all necessary server settings
export default {
    // The port your Express server will run on.
    // If PORT is not defined in the .env file, it defaults to 3000.
    PORT: process.env.PORT || 3000,

    // The port used to connect to Redis.
    // Defaults to 6379 (which is the default Redis port) if not defined in the .env file.
    // parseInt ensures that the port is read as a number.
    REDIS_PORT: parseInt(process.env.REDIS_PORT || "6379", 10),

    // The host used to connect to Redis.
    // Defaults to '127.0.0.1' (localhost) if not defined in the .env file.
    REDIS_HOST: process.env.REDIS_HOST || '127.0.0.1'
}
