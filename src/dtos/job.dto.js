import { z } from 'zod';

// ✅ Create Job DTO
export const JobCreateSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  location: z.string().min(2, "Location is required"),
  jobType: z
  .string()
  .transform((val) => val.trim().toLowerCase())
  .refine(
    (val) => ["full-time", "part-time", "contract"].includes(val),
    { message: "Invalid job type. Use Full-Time, Part-Time, or Contract" }
  ),

  company: z.string().min(2, "Company name is required"),
  postedBy: z.string().min(5, "PostedBy must be a valid user id"),
  skills: z.array(z.string()).optional(), // optional array of strings
});

// ✅ Update Job DTO (partial = all fields optional)
 export const JobUpdateSchema = JobCreateSchema.partial();
