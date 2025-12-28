const { StatusCodes } = require('http-status-codes');
const problemController = require('../src/controllers/problem.controller');
const problemService = require('../src/services/problem.service');

jest.mock('../src/services/problem.service');

describe("tests", () => {
  let req, res, next;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn();
  });

  test("Should get all the problems", async () => {
    const problems = [{ id: 1, title: "Two Sum" }];
    problemService.prototype.getAllProblems.mockResolvedValue(problems);

    await problemController.getProblems(req, res, next);

    expect(res.status).toHaveBeenCalledWith(StatusCodes.OK);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Succesfully fetched all the problems",
      error: {},
      data: problems
    });
    expect(problemService.prototype.getAllProblems).toHaveBeenCalledTimes(1);
    expect(next).not.toHaveBeenCalled();
  });
});
