import { z } from 'zod';

export const ApplicationCreateSchema = z.object({
  jobId: z.string().min(5, 'jobId is required'),
});

// you can add update DTOs later if needed
