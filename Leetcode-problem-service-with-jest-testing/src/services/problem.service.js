const sanitizeMarkdownContent= require('../utils/markdownSanitizer')


class ProblemService{
    constructor(problemRepository){
        this.problemRepository=problemRepository;
    }

    async createProblem(problemData){ //no need of catching error because we're handling in the controller
            //sanitize the markdown for description
            problemData.description=sanitizeMarkdownContent(problemData.description);
            const problem = await this.problemRepository.createProblem(problemData);
            return problem;
    }

    async getAllProblems(){
        const problem = await this.problemRepository.getAllProblems();
        return problem;
    }

    async getProblem(problemId){
        const problem = await this.problemRepository.getProblem(problemId);
        return problem;
    }

    async deleteProblem(problemId){
        const problem = await this.problemRepository.deleteProblem(problemId);
        return problem;
    }


}

module.exports=ProblemService;