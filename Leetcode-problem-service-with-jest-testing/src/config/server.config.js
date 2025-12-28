const dotenv=require('dotenv');

dotenv.config();

module.exports={
    PORT: process.env.PORT || 3000, //if somebody forget to create .env file
    ATLAS_DB_URL : process.env.ATLAS_DB_URL,
    LOG_DB_URL : process.env.LOGGER_DB_URL,
    NODE_ENV: process.env.NODE_ENV || "development",
    COSMOS_URL: process.env.COSMOS_DB_URL,
    COSMOS_KEY : process.env.COSMOS_DB_KEY,
}