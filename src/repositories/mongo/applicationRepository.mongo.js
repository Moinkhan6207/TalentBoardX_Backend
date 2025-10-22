import Application from '../../models/mongos/application.model.js';

const mongoApplicationRepo = {
  async createApplication(data) {
    return await Application.create(data);
  },

  async findByUser(userId) {
    return await Application.find({ userId }).populate('jobId');
  },

  async findById(id) {
    return await Application.findById(id).populate('jobId userId');
  },
};

export default mongoApplicationRepo;
