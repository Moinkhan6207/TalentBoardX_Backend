import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'defaultsecret';
const EXPIRES_IN = '1d';

// ✅ Hash password before saving user
export const hashPassword = async (plainPassword) => {
  return await bcrypt.hash(plainPassword, 10);
};

// ✅ Compare passwords during login
export const comparePassword = async (input, storedHash) => {
  return await bcrypt.compare(input, storedHash);
};

// ✅ Generate JWT Token
export const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: EXPIRES_IN }
  );
};

// ✅ Verify JWT Token
export const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

// ✅ Check role permissions
export const checkRole = (userRole, allowedRoles) => {
  return allowedRoles.includes(userRole);
};
