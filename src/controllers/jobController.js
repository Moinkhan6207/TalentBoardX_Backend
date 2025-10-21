import { JobCreateSchema } from '../dtos/job.dto.js';
import * as jobService from '../services/jobService.js';



export const createJob = async (req, res, next) => {
  try {
    // ✅ Step 1: Validate data
    const jobData = JobCreateSchema.parse(req.body);

    // ✅ Step 2: Pass validated data to service
    const job = await jobService.createJob(jobData);

    // ✅ Step 3: Send clean response
    res.status(201).json({
      success: true,
      message: "Job created successfully",
      data: job,
    });
  } catch (err) {
    // Zod validation error automatically handled
    next(err);
  }
};
