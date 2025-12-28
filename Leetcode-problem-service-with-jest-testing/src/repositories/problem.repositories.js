// const logger = require('../config/logger.config.js');
const NotFound = require('../errors/notfound.error.js');
const {Problem} = require('../models')

class ProblemRepository{
    async createProblem (problemData){ 
        try {
            const problem = await Problem.create({
                title : problemData.title,
                codeStubs:problemData.codeStubs,
                description : problemData.description,
                testCases: problemData.testCases ||  [],
            })
            return problem;
        } catch (error) { 
            console.log(error);
            throw error;
        }
    }

    async getAllProblems(){
        try {
            const problems = await Problem.find({}); 
            return problems;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async getProblem(id){
        try {
            const problem = await Problem.findById(id);
            if(!problem){
                throw new NotFound("Problem",id);
            }
            return problem;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async deleteProblem(id){
        try {
            const deletedProblem = await Problem.findByIdAndDelete(id);
            if(!deletedProblem){
                // logger.error(`Problem with id: ${id} not found in the db`)
                throw new NotFound("Problem",id);
            } 
            return deletedProblem;
            
        } catch (error) {
            console.log(error);
            throw error;
        }
    }


}

module.exports = ProblemRepository;