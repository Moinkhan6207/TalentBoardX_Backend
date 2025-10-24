import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    jobType: {
      type: String,
      enum: ['full-time', 'part-time', 'contract'], // ✅ FIXED: replaced zod logic with enum
      required: true,
    },
    company: { type: String, required: true },
    postedBy: { type: String, required: true }, // ✅ keep it string for now (optional objectId later)
    isActive: { type: Boolean, default: true },
    skills: [{ type: String }],
  },
  { timestamps: true }
);

const Job = mongoose.model('Job', JobSchema);
export default Job;
