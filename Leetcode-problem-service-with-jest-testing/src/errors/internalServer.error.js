const BaseError = require('./base.error')
const {StatusCodes} = require('http-status-codes');

class internalServer extends BaseError{
    constructor(details){
        super("InternalServerError", StatusCodes.INTERNAL_SERVER_ERROR,"Something Went Wrong", details);

    }
}

module.exports=internalServer;