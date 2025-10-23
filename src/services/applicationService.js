import { applicationRepository } from '../repositories/index.js';

// Apply to a job
export const applyToJob = async ({ userId, jobId, resumePath }) => {

const job = await jobRepository.getJobById(jobId);
  if (!job) throw new Error('Job not found');

  // 2️⃣ Check job is active
  if (!job.isActive) throw new Error('Job is no longer accepting applications');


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
