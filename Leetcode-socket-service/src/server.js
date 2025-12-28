const {createServer} = require('http');
const {Server} = require('socket.io');
const express = require('express');
const Redis = require('ioredis');
const bodyParser = require('body-parser');

// express app setup
// we will use express to create a simple http server to receive POST requests from other services
// these requests will contain the userId and payload to be sent via socket.io
// we will then fetch the socket.id for the given userId from redis and send the payload to that socket.id



const app = express(); // create an express app instance
app.use(bodyParser.json()); // middleware to parse json request body
const httpServer = createServer(app); // create an http server instance by passing the express app.


const redisCache = new Redis(); // create a redis client instance. by default it connects to localhost:6379


const io = new Server(httpServer, { // socket.io server instance. in options we allow CORS for all origins
    cors: {
        origin: '*',
    }, //preflight request check this first if you have done this browser wont throw CORS error
});



io.on('connection', (socket) => { // listen for incoming connections from clients
    console.log('a user connected '+ socket.id); // log the socket id of the connected client

    socket.on("setUserId",(userId)=>{
        redisCache.set(userId,socket.id); // store the mapping of userId to socket.id in redis
        console.log("userId and socketId mapping stored in redis", userId, socket.id);
    })

    socket.on('getConnectionId', async (userId)=>{ // listen for getConnectionId event from client with userId
        const connId = await redisCache.get(userId); // fetch the socket.id for the given userId from redis
        console.log("socket id requested by client -> ",connId ); 
        socket.emit("connectionId",connId); // send the socket.id back to the client
    })
});



app.post('/sendPayload',async (req,res)=>{
    console.log("Received request to /sendPayload with body:", req.body);
    const {userId, payload} = req.body; // read userId and payload from the request body
    if(!userId || !payload){
        return res.status(400).send({message: "userId and payload are required in the request body"});
    }
    const socketId = await redisCache.get(userId); // fetch the socket.id for the given userId from redis
    if(!socketId){
        return res.status(404).send({message: "No active socket connection found for the given userId"});
    }
    io.to(socketId).emit("submissonPayloadResponse", payload); // send the payload to the specific socket.id
    return res.status(200).send({message: "payload sent to user via socket"});
})




httpServer.listen(3003, () => { // start the http server on port 3000
  console.log('listening on port:3003');
});

module.exports = io; // export the io instance so that other services can use it        




//we will setup redis cache for this service later not redis queue 