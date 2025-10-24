import { jobRepository } from '../repositories/index.js';
import { createError } from '../utils/customError.js';

// ✅ Create a new job
export const createJob = async (jobData) => {
  return await jobRepository.createJob(jobData);
};

// ✅ Get all jobs with filters
export const getJobs = async (filters) => {
  return await jobRepository.getAllJobs(filters);
};

// ✅ Get job by ID with validation
export const getAllJobById = async (id) => {
  const job = await jobRepository.getAllJobById(id);
  if (!job) throw createError('Job not found', 404);
  return job;
};

export const updateJob = async (id, updateData) => {
  const job = await jobRepository.getAllJobById(id);
  if (!job) throw createError('Job not found', 404);

  const updatedJob = await jobRepository.updateJob(id, updateData);
  if (!updatedJob) throw createError('Failed to update job', 400);

  return updatedJob;
};


// ✅ Delete job
export const deleteJob = async (id) => {
  const job = await jobRepository.getAllJobById(id); // ✅ FIXED HERE
  if (!job) throw createError('Job not found', 404);
  return await jobRepository.deleteJob(id);
};
