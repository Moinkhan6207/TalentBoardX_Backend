// src/controllers/applicationController.js
import { ApplicationCreateSchema } from '../dtos/application.dto.js';
import * as applicationService from '../services/applicationService.js';
import mongoose from 'mongoose';
import { createError } from '../utils/customError.js';

export const applyToJob = async (req, res, next) => {
  try {
    const validated = ApplicationCreateSchema.parse(req.body);
    const resumeFile = req.file;
    if (!resumeFile) throw createError('Resume file is required', 400);

    const application = await applicationService.applyToJob({
      userId: req.user.id,
      jobId: validated.jobId,
      resumePath: resumeFile.path,
    });

    res.status(201).json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

export const getMyApplications = async (req, res, next) => {
  try {
    const apps = await applicationService.getApplicationsByUser(req.user.id);
    res.status(200).json({ success: true, data: apps });
  } catch (error) {
    next(error);
  }
};

export const getAllApplications = async (req, res, next) => {
  try {
    const apps = await applicationService.getAllApplications();
    res.status(200).json({ success: true, data: apps });
  } catch (error) {
    next(error);
  }
};

export const getApplicationById = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid application id' });
    }

    const app = await applicationService.getApplicationById(id);
    if (!app) return res.status(404).json({ success: false, message: 'Application not found' });
    res.status(200).json({ success: true, data: app });
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid application id' });
    }
    await applicationService.deleteApplication(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
