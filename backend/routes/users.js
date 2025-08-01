const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// @route   GET /api/users/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const userProfile = user.getPublicProfile();
    res.json({
      success: true,
      user: userProfile
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, phone, bio, university, course, year, specialization, experience } = req.body;
    
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update basic info
    if (name) user.name = name;
    if (phone) user.profile.phone = phone;
    if (bio) user.profile.bio = bio;

    // Update role-specific info
    if (user.role === 'student') {
      if (university) user.profile.university = university;
      if (course) user.profile.course = course;
      if (year) user.profile.year = year;
    } else if (user.role === 'counselor') {
      if (specialization) user.profile.specialization = specialization;
      if (experience) user.profile.experience = experience;
    }

    await user.save();

    const userProfile = user.getPublicProfile();
    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: userProfile
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/users/counselors
// @desc    Get list of verified counselors
// @access  Private (Students only)
router.get('/counselors', auth, authorize('student'), async (req, res) => {
  try {
    const counselors = await User.find({
      role: 'counselor',
      'profile.isVerified': true,
      isActive: true
    }).select('name profile.specialization profile.experience profile.bio');

    res.json({
      success: true,
      counselors
    });
  } catch (error) {
    console.error('Get counselors error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
