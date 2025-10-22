import mongoose from 'mongoose';
import { z } from 'zod';

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    jobType: z
    .string()
    .transform((val) => val.trim().toLowerCase())
    .refine(
      (val) => ["full-time", "part-time", "contract"].includes(val),
      { message: "Invalid job type. Use Full-Time, Part-Time, or Contract" }
    ),
    company: { type: String, required: true },
    postedBy: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    skills: [String],
  },
  { timestamps: true }
);

const Job = mongoose.model('Job', JobSchema);
export default Job;
