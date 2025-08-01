const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  role: {
    type: String,
    enum: ['student', 'counselor', 'admin'],
    default: 'student'
  },
  profile: {
    university: {
      type: String,
      trim: true
    },
    course: {
      type: String,
      trim: true
    },
    year: {
      type: Number,
      min: 1,
      max: 6
    },
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters']
    },
    avatar: {
      type: String,
      default: null
    },
    phone: {
      type: String,
      match: [/^\+?[\d\s-()]+$/, 'Please enter a valid phone number']
    },
    specialization: { // For counselors
      type: String,
      trim: true
    },
    experience: { // For counselors
      type: Number,
      min: 0
    },
    isVerified: { // For counselors
      type: Boolean,
      default: false
    }
  },
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      chat: { type: Boolean, default: true }
    },
    privacy: {
      showProfile: { type: Boolean, default: true },
      allowMessages: { type: Boolean, default: true }
    },
    theme: {
      type: String,
      enum: ['light', 'dark', 'mood-based'],
      default: 'light'
    },
    language: {
      type: String,
      default: 'en'
    }
  },
  verification: {
    isVerified: { type: Boolean, default: false },
    verificationToken: String,
    verificationExpires: Date
  },
  passwordReset: {
    resetToken: String,
    resetExpires: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date,
    default: Date.now
  },
  loginAttempts: {
    type: Number,
    default: 0
  },
  lockUntil: Date,
  // New fields for enhanced features
  emergencyContact: {
    name: String,
    phone: String,
    relationship: String
  },
  mentalHealthInfo: {
    hasHistory: { type: Boolean, default: false },
    currentMedication: String,
    allergies: String,
    emergencyNotes: String
  }
}, {
  timestamps: true
});

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ 'profile.university': 1 });

// Virtual for account lock
userSchema.virtual('isLocked').get(function() {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to increment login attempts
userSchema.methods.incLoginAttempts = function() {
  if (this.lockUntil && this.lockUntil < Date.now()) {
    return this.updateOne({
      $unset: { lockUntil: 1 },
      $set: { loginAttempts: 1 }
    });
  }
  
  const updates = { $inc: { loginAttempts: 1 } };
  
  if (this.loginAttempts + 1 >= 5 && !this.isLocked) {
    updates.$set = { lockUntil: Date.now() + 2 * 60 * 60 * 1000 }; // 2 hours
  }
  
  return this.updateOne(updates);
};

// Method to get public profile
userSchema.methods.getPublicProfile = function() {
  const user = this.toObject();
  delete user.password;
  delete user.passwordReset;
  delete user.verification;
  delete user.loginAttempts;
  delete user.lockUntil;
  delete user.mentalHealthInfo;
  return user;
};

module.exports = mongoose.model('User', userSchema);

