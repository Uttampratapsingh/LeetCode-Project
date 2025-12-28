async function createSubmission(req, res) {
    const response = await req.server.SubmissionService.addSubmission(req.body); // Call the addSubmission function from the SubmissionService with the request body.
    return res.status(201).send({
        message: 'Submission created successfully',
        data: response,
        status: 'success',
        error: false
    })
}

module.exports  = {
    createSubmission
}