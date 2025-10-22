import { applicationRepository } from '../repositories/index.js';

// Apply to a job
export const applyToJob = async ({ userId, jobId, resumePath }) => {
  return await applicationRepository.createApplication({
    jobId,
    userId,
    resumePath,
    status: 'submitted',
    aiMatchScore: null,
    aiFeedback: null,
  });
};

// Get all applications of current user
export const getApplicationsByUser = async (userId) => {
  return await applicationRepository.findByUser(userId);
};

// Get single application
export const getApplicationById = async (id) => {
  return await applicationRepository.findById(id);
};
