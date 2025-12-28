const express=require('express')
const bodyParser=require('body-parser')
const {PORT}=require('./config/server.config');
const apiRouter = require('./routes');
const errorHandler = require('./utils/errorHandler');
const connectToDB = require('./config/db.config');

const app =  express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.text());


app.use('/api',apiRouter); //if any request comes and route start with /api, we map it to apiRouter

app.get('/ping',(req,res)=>{
    return res.status(200).json({Message: 'Problem Service is Alive'})
})

//last middleware if any error comes
app.use(errorHandler);

app.listen(PORT, async ()=>{
    console.log(`Server started at PORT: ${PORT}`)
    await connectToDB();
    console.log("Successfully connected to DB");
})