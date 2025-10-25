import Application from '../models/mongos/application.model.js';

const applicationRepository = {
  async createApplication(data) {
    return await Application.create(data);
  },

  async getApplicationsByUser(userId) {
    return await Application.find({ applicant: userId })
      .populate('job', 'title company location');
  },

  async getApplicationById(id) {
    return await Application.findById(id)
      .populate('job', 'title company location')
      .populate('applicant', 'name email');
  },

  async getAllApplications() {
    return await Application.find()
      .populate('job', 'title company')
      .populate('applicant', 'name email');
  },

  async deleteApplication(id) {
    return await Application.findByIdAndDelete(id);
  },
};

export default applicationRepository;
