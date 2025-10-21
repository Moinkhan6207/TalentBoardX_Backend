import { jobRepository } from '../repositories/index.js';

export const createJob = async (data) => {
  return await jobRepository.createJob(data);
};

export const getAllJobs = async () => {
  return await jobRepository.getAllJobs();
};
