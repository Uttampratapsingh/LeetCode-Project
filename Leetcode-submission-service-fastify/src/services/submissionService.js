const SubmissionProducer = require('../producers/submissionQueueProducer');
const SubmissionCreationError = require('../errors/submissionCreationError');
const { fetchProblemDetails } = require('../apis/problemAdminApi');

class SubmissionService {
    constructor(submissionRepository) {
        this.submissionRepository = submissionRepository; // Injecting the repository into the service
    }

    async addSubmission(submissionData) {
        console.log("submissionData in submissionService", submissionData);

        //Hit the problem admin service to fetch problem details
        const problemId = submissionData.problemId;
        const userId = submissionData.userId;
        const problemAdminApiResponse = await fetchProblemDetails(problemId);

        if (!problemAdminApiResponse) {
            throw new SubmissionCreationError('Failed to fetch problem details from Problem Admin Service');
        }

        console.log("problemAdminApiResponse in submissionService", problemAdminApiResponse);

        console.log("problemAdminApiResponse.data.codeStub", problemAdminApiResponse.data.codeStubs);

        console.log("submissionData.language", submissionData.language);
        console.log("problemAdminApiResponse.data.codeStubs[0].language", problemAdminApiResponse.data.codeStubs[0].language);

        const languageCodeStub = problemAdminApiResponse.data.codeStubs.find((stub) => {
            return stub.language.toLowerCase() === submissionData.language.toLowerCase(); //return undefine for false
        });
        console.log("languageCodeStub", languageCodeStub);
        // const codeToBeSubmitted = ;


        //now modify the code
        submissionData.code = languageCodeStub.startingSnippet + "\n\n" + submissionData.code + "\n\n" + languageCodeStub.endingSnippet;

        console.log("Modified submissionData.code", submissionData.code);

        //now same logic as before
        const submission = await this.submissionRepository.createSubmission(submissionData);
        if(!submission){
             throw new SubmissionCreationError('Failed to create a submission in the repository');
        }
        console.log(submission);
        const response = await SubmissionProducer({

            [submission._id]:{ //solving the problem of key in evaluator service 
                code: submission.code,
                language : submission.language,
                inputCase : problemAdminApiResponse.data.testCases[0].input,
                outputCase: problemAdminApiResponse.data.testCases[0].output,
                userId,
                submissionId: submission._id,
            }
        });


        return {
            queueResponse: response,
            submissionData: submissionData
        };
    }
}

module.exports = SubmissionService;