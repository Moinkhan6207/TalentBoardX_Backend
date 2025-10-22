import { jest } from '@jest/globals';

// Mock jobService module
jest.unstable_mockModule('../../src/services/jobService.js', () => ({
  getJobById: jest.fn(),
}));

// Dynamically import AFTER mock setup
const { getJobById } = await import('../../src/controllers/jobController.js');
const jobService = await import('../../src/services/jobService.js');

describe('Job Controller – getJobById', () => {
  const mockReq = { params: { id: '123' } };
  const mockRes = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  };
  const mockNext = jest.fn();

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return 200 and job data if found', async () => {
    const mockJob = { id: '123', title: 'React Developer' };
    jobService.getJobById.mockResolvedValue(mockJob);

    await getJobById(mockReq, mockRes, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(200);
    expect(mockRes.json).toHaveBeenCalledWith({ success: true, data: mockJob });
  });

  it('should return 404 if job not found', async () => {
    jobService.getJobById.mockResolvedValue(null);

    await getJobById(mockReq, mockRes, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(404);
    expect(mockRes.json).toHaveBeenCalledWith({ success: false, message: 'Job not found' });
  });

  it('should call next with error on exception', async () => {
    const error = new Error('DB error');
    jobService.getJobById.mockRejectedValue(error);

    await getJobById(mockReq, mockRes, mockNext);

    expect(mockNext).toHaveBeenCalledWith(error);
  });
});
