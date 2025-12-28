const Submission = require('../models/submissionModel');

class SubmissionRepository{
    constructor(){
        this.submissionModel = Submission;
    }

    async createSubmission(submissionData) {
        const response = await this.submissionModel.create(submissionData);
        return response;
    }

    async updateSubmission(submissionId, updateData) {
        const response = await this.submissionModel.findByIdAndUpdate(
            submissionId,
            updateData,
            { new: true } // Return the updated document
        );
        return response;
    }
}

module.exports = SubmissionRepository;