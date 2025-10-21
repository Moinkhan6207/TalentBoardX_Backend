import { userRepository } from '../repositories/index.js';

export const registerUser = async (data) => {
  const exists = await userRepository.findUserByEmail(data.email);
  if (exists) throw new Error('User already exists');
  return await userRepository.createUser(data);
};
