import Job from '../../models/mongos/job.model.js';

const mongoJobRepo = {
  async createJob(data) {
    return await Job.create(data);
  },

  async getAllJobById(id) {
    return await Job.findById(id).populate('postedBy', 'name email');
  },

  async getAllJobs(filters = {}) {
    const query = {};
    if (filters.location) query.location = filters.location;
    if (filters.jobType) query.jobType = filters.jobType;
    if (filters.skills) query.skills = { $in: filters.skills };
    if (filters.search) {
      query.title = { $regex: filters.search, $options: 'i' };
    }

    return await Job.find(query).sort({ createdAt: -1 });
  },

  async updateJob(id, updateData) {
  const job = await Job.findById(id);
  if (!job) return null;

  // ✅ Update only the provided fields
  Object.keys(updateData).forEach((key) => {
    job[key] = updateData[key];
  });

  // ✅ Save without requiring all fields again
  await job.save({ validateBeforeSave: false }); // this disables mongoose required validation

  return job;
},


  async deleteJob(id) {
    return await Job.findByIdAndDelete(id);
  },
};

export default mongoJobRepo;
