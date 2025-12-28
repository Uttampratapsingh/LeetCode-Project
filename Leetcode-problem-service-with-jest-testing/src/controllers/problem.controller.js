const {StatusCodes} = require("http-status-codes");
const NotImplemented = require("../errors/notImplemented.error");
const {ProblemService}=require('../services');
const {ProblemRepository}=require('../repositories');
// const logger = require("../config/logger.config");

const problemService= new ProblemService(new ProblemRepository());

function pingProblemController(req,res){
    // logger.error("ping error logs for ping controller", )
    return res.status(200).json({message: "Problem controller is up"});
}

async function addProblem(req,res,next){
    try {
        const newProblem=await problemService.createProblem(req.body);
        return res.status(StatusCodes.CREATED).json({
            success: true,
            message: "Succesfully created a new problem",
            error: {},
            data: newProblem
        })
    } catch (error) {
        next(error);
    }
}

async function getProblem(req,res,next){
    try {
        const response = await problemService.getProblem(req.params.id);
        return res.status(StatusCodes.OK).json({
            success: true,
            message: "Succesfully fetched a problem",
            error: {},
            data: response
        })
    } catch (error) {
        next(error);
    }}

async function getProblems(req,res,next){
    try {
        const response = await problemService.getAllProblems();
        return res.status(StatusCodes.OK).json({
            success: true,
            message: "Succesfully fetched all the problems",
            error: {},
            data: response
        })
    } catch (error) {
        next(error);
    }
}

async function deleteProblem(req,res,next){
    try {
        const response = await problemService.deleteProblem(req.params.id);
        return res.status(StatusCodes.OK).json({
            success: true,
            message: "Succesfully deleted the problems",
            error: {},
            data: response
        })
    } catch (error) {
        next(error);
    }
}

function updateProblem(req,res,next){
    return res.status(StatusCodes.NOT_IMPLEMENTED).json({message : "not implemented"});
}

module.exports={
    addProblem,
    getProblem,
    deleteProblem,
    getProblems,
    updateProblem,
    pingProblemController
}

/**
 * res.status -> returns the same response object with status property set
 * .json -> returns the same response object which has status set but this json to be returned is also set
 */