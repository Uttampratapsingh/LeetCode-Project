const mongoose= require('mongoose');
const { NODE_ENV, ATLAS_DB_URL } = require('./serverConfig');

async function connectToDB(){
    try {
        if(NODE_ENV==="development"){
            await mongoose.connect(ATLAS_DB_URL); // use %40 for @ in password
            console.log("Connected to MongoDB in development mode");
        }
        // else{
        //     await mongoose.connect("some other url");
        // }
    } catch (error) {
        console.log("Unable to connect to the server");
        console.log(error);
    }
}

module.exports = connectToDB;