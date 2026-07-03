const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  try {
    const { name, email, password, businessType, location } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please add all required fields' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      businessType,
      location,
    });

    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        businessType: user.businessType,
        location: user.location,
        shopName: user.shopName,
        whatsappNumber: user.whatsappNumber,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check for user email
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        businessType: user.businessType,
        location: user.location,
        shopName: user.shopName,
        whatsappNumber: user.whatsappNumber,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const fields = ['name','email','businessType','location','city','shopName','tagline','whatsappNumber','instagramHandle'];
    fields.forEach(f => { if (req.body[f] !== undefined) user[f] = req.body[f]; });

    // Nested preferences
    if (req.body.preferences) {
      const currentPrefs = user.preferences && typeof user.preferences.toObject === 'function' ? user.preferences.toObject() : (user.preferences || {});
      user.preferences = { ...currentPrefs, ...req.body.preferences };
    }
    // Nested notifications
    if (req.body.notifications) {
      const currentNotifs = user.notifications && typeof user.notifications.toObject === 'function' ? user.notifications.toObject() : (user.notifications || {});
      user.notifications = { ...currentNotifs, ...req.body.notifications };
    }
    // Password change
    if (req.body.newPassword) {
      if (!req.body.currentPassword) return res.status(400).json({ message: 'Current password required' });
      const ok = await user.matchPassword(req.body.currentPassword);
      if (!ok) return res.status(400).json({ message: 'Current password is incorrect' });
      user.password = req.body.newPassword;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      businessType: updatedUser.businessType,
      location: updatedUser.location,
      city: updatedUser.city,
      shopName: updatedUser.shopName,
      tagline: updatedUser.tagline,
      whatsappNumber: updatedUser.whatsappNumber,
      instagramHandle: updatedUser.instagramHandle,
      preferences: updatedUser.preferences,
      notifications: updatedUser.notifications,
      token: generateToken(updatedUser._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete account
// @route   DELETE /api/auth/account
// @access  Private
const deleteAccount = async (req, res) => {
  try {
    const AIResult = require('../models/AIResult');
    await AIResult.deleteMany({ userId: req.user._id });
    await User.findByIdAndDelete(req.user._id);
    res.status(200).json({ message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  deleteAccount,
};
