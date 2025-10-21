import mongoose from 'mongoose';

export const connectMongo = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/talentboardx';
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};
