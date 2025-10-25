// src/repositories/mongo/applicationRepository.mongo.js
import Application from '../../models/mongos/application.model.js';

const mongoApplicationRepo = {
  async createApplication(data) {
    return await Application.create(data);
  },

  async getApplicationsByUser(userId) {
    return await Application.find({ userId }).populate('jobId');
  },

  async getApplicationById(id) {
    return await Application.findById(id).populate('jobId userId');
  },

  async getAllApplications() {
    return await Application.find().populate('jobId userId');
  },

  async deleteApplication(id) {
    return await Application.findByIdAndDelete(id);
  },
};

export default mongoApplicationRepo;
