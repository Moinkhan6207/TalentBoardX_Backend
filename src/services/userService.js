import { userRepository } from '../repositories/index.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// SIGNUP
export const signup = async (data) => {
  const existing = await userRepository.findUserByEmail(data.email);
  if (existing) throw new Error('User already exists');

  const hashedPassword = await bcrypt.hash(data.password, 10);
  const user = await userRepository.createUser({
    ...data,
    password: hashedPassword,
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

// LOGIN
export const login = async ({ email, password }) => {
  const user = await userRepository.findUserByEmail(email);
  if (!user) throw new Error('Invalid credentials');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Invalid credentials');

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return token;
};

// GET USER BY ID
export const getUserById = async (id) => {
  const user = await userRepository.findUserById(id);
  if (!user) throw new Error('User not found');

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};
