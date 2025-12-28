const dotenv = require('dotenv');
dotenv.config();

module.exports = {
    PORT : process.env.PORT || 3000, // Default to 3000 if PORT is not set in .env
    ATLAS_DB_URL : process.env.ATLAS_DB_URL, // MongoDB connection string
    NODE_ENV: process.env.NODE_ENV || 'developmentt',
    REDIS_PORT: process.env.REDIS_PORT || "6379", //no need to parsing because it is JS project not TS,
    REDIS_HOST: process.env.REDIS_HOST || '127.0.0.1',
    PROBLEM_ADMIN_SERVICE_URL : process.env.PROBLEM_ADMIN_SERVICE_URL,
}