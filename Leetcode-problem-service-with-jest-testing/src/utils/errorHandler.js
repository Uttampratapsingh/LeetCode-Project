const { StatusCodes } = require("http-status-codes");
const BaseError = require("../errors/base.error");

function errorHandler(err,req,res,next){
    if(err instanceof BaseError){
        return res.status(err.statusCode).json({
            success : false,
            message : err.message,
            error : err.details,
            data: {}, //beacuse this is an exception so no data is going to provide
        })
    }else{
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            success : false,
            message : "Something went wrong",
            error : err,
            data: {}, //beacuse this is an exception so no data is going to provide
        })
    }
}

module.exports=errorHandler;