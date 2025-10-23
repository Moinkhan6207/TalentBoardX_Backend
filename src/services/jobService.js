import { jobRepository } from '../repositories/index.js';
import { createError } from '../utils/customError.js';

// ✅ Create a new job
export const createJob = async (jobData) => {
  // Future: Add business logic like role-based validation
  return await jobRepository.createJob(jobData);
};

// ✅ Get jobs with filters
export const getJobs = async (filters) => {
  return await jobRepository.getAllJobs(filters);
};

// ✅ Get job by ID with validation
export const getJobById = async (id) => {
  const job = await jobRepository.getJobById(id);
  if (!job) throw createError('Job not found', 404);
  return job;
};

// ✅ Update job details
export const updateJob = async (id, updateData) => {
  const job = await jobRepository.getJobById(id);
  if (!job) throw createError('Job not found', 404);
  return await jobRepository.updateJob(id, updateData);
};

// ✅ Delete job
export const deleteJob = async (id) => {
  const job = await jobRepository.getJobById(id);
  if (!job) throw createError('Job not found', 404);
  return await jobRepository.deleteJob(id);
};
