// src/controllers/applicationController.js
import { ApplicationCreateSchema } from '../dtos/application.dto.js';
import * as applicationService from '../services/applicationService.js';

// ✅ Apply to Job Controller
export const applyToJob = async (req, res, next) => {
  try {
    const validated = ApplicationCreateSchema.parse(req.body);
    const resumeFile = req.file;

    if (!resumeFile)
      return res.status(400).json({ success: false, message: 'Resume file is required' });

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

// ✅ Get My Applications
export const getMyApplications = async (req, res, next) => {
  try {
    const apps = await applicationService.getApplicationsByUser(req.user.id);
    res.status(200).json({ success: true, data: apps });
  } catch (error) {
    next(error);
  }
};

// ✅ Get Application by ID
export const getApplicationById = async (req, res, next) => {
  try {
    const app = await applicationService.getApplicationById(req.params.id);
    if (!app)
      return res.status(404).json({ success: false, message: 'Application not found' });
    res.status(200).json({ success: true, data: app });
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
