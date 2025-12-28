class BaseError extends Error{
    constructor(name ,statusCode, description,details){
        super(description);
        this.name=name;
        this.statusCode=statusCode;
        // Error.captureStackTrace(this); //not needed already getting access (err.stack) fue to extends Error 
        this.details=details;
    }
}

module.exports=BaseError;