// Fallback authentication when database is not available
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory user storage (fallback when database is not available)
let users = [];

// Helper functions
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(12);
  return await bcrypt.hash(password, salt);
};

const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// Fallback user registration
const registerUserFallback = async (userData) => {
  // Check if user already exists
  const existingUser = users.find(user => user.email === userData.email);
  if (existingUser) {
    throw new Error('User already exists with this email');
  }

  // Hash password
  const hashedPassword = await hashPassword(userData.password);

  // Create user object
  const newUser = {
    _id: Date.now().toString(),
    name: userData.name,
    email: userData.email,
    password: hashedPassword,
    role: userData.role || 'student',
    profile: {
      university: userData.university,
      course: userData.course,
      year: userData.year,
      specialization: userData.specialization,
      experience: userData.experience,
      isVerified: userData.role === 'counselor' ? false : true
    },
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  };

  users.push(newUser);

  // Return user without password
  const { password, ...userResponse } = newUser;
  return userResponse;
};

// Fallback user login
const loginUserFallback = async (email, password) => {
  // Find user
  const user = users.find(u => u.email === email);
  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Check if account is active
  if (!user.isActive) {
    throw new Error('Account is deactivated');
  }

  // Compare password
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  // Update last login
  user.lastLogin = new Date();

  // Return user without password
  const { password: _, ...userResponse } = user;
  return userResponse;
};

// Find user by ID (fallback)
const findUserByIdFallback = async (userId) => {
  const user = users.find(u => u._id === userId);
  if (user) {
    const { password, ...userResponse } = user;
    return userResponse;
  }
  return null;
};

// Get public profile (fallback)
const getPublicProfileFallback = (user) => {
  const { password, ...publicProfile } = user;
  return publicProfile;
};

module.exports = {
  registerUserFallback,
  loginUserFallback,
  findUserByIdFallback,
  getPublicProfileFallback,
  generateToken
};
