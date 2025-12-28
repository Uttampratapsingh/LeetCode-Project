const mongoose= require('mongoose');
const { NODE_ENV, ATLAS_DB_URL } = require('./server.config');

async function connectToDB(){
    try {
        if(NODE_ENV==="development"){
            await mongoose.connect(ATLAS_DB_URL); // use %40 for @ in password
        }
        // else{
        //     await mongoose.connect("some other url");
        // }
    } catch (error) {
        console.log("Unable to connect to the server");
        console.log(error);
    }
}

module.exports=connectToDB