// Simple file-based authentication for testing without MongoDB
const fs = require('fs').promises;
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const USERS_FILE = path.join(__dirname, '../data/users.json');

// Ensure data directory exists
const ensureDataDir = async () => {
  const dataDir = path.dirname(USERS_FILE);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
};

// Load users from file
const loadUsers = async () => {
  try {
    await ensureDataDir();
    const data = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // File doesn't exist, return empty array
    return [];
  }
};

// Save users to file
const saveUsers = async (users) => {
  await ensureDataDir();
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
};

// Register user
const registerUser = async (userData) => {
  const users = await loadUsers();
  
  // Check if user already exists
  const existingUser = users.find(user => user.email === userData.email);
  if (existingUser) {
    throw new Error('User already exists with this email');
  }

  // Hash password
  const salt = await bcrypt.genSalt(12);
  const hashedPassword = await bcrypt.hash(userData.password, salt);

  // Create user object
  const newUser = {
    id: Date.now().toString(),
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
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  };

  users.push(newUser);
  await saveUsers(users);

  // Return user without password
  const { password, ...userResponse } = newUser;
  return userResponse;
};

// Login user
const loginUser = async (email, password) => {
  const users = await loadUsers();
  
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
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  // Update last login
  user.lastLogin = new Date().toISOString();
  await saveUsers(users);

  // Return user without password
  const { password: _, ...userResponse } = user;
  return userResponse;
};

// Find user by ID
const findUserById = async (userId) => {
  const users = await loadUsers();
  const user = users.find(u => u.id === userId);
  if (user) {
    const { password, ...userResponse } = user;
    return userResponse;
  }
  return null;
};

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

module.exports = {
  registerUser,
  loginUser,
  findUserById,
  generateToken
};
