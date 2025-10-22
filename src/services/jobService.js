import { jobRepository } from '../repositories/index.js';

export const createJob = async (data) => {
  return await jobRepository.createJob(data);
};

// Get all (with optional filters)
export const getAllJobs = async (filters = {}) => {
  return await jobRepository.getAllJobs(filters);
};

// Get by id
export const getJobById = async (id) => {
  return await jobRepository.getJobById(id);
};

// Update
export const updateJob = async (id, updateData) => {
  return await jobRepository.updateJob(id, updateData);
};

// Delete
export const deleteJob = async (id) => {
  return await jobRepository.deleteJob(id);
};

export default {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
};
