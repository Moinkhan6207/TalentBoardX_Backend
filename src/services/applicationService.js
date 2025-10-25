// src/services/applicationService.js
import { applicationRepository } from '../repositories/index.js';
import { createError } from '../utils/customError.js';

export const applyToJob = async ({ userId, jobId, resumePath }) => {
  // Optionally check if job exists here by calling jobRepository
  return await applicationRepository.createApplication({
    jobId,
    userId,
    resumePath,
    status: 'submitted',
    aiMatchScore: null,
    aiFeedback: null,
  });
};

export const getApplicationsByUser = async (userId) => {
  return await applicationRepository.getApplicationsByUser(userId);
};

export const getApplicationById = async (id) => {
  const app = await applicationRepository.getApplicationById(id);
  if (!app) throw createError('Application not found', 404);
  return app;
};

export const getAllApplications = async () => {
  return await applicationRepository.getAllApplications();
};

export const deleteApplication = async (id) => {
  const app = await applicationRepository.getApplicationById(id);
  if (!app) throw createError('Application not found', 404);
  return await applicationRepository.deleteApplication(id);
};
