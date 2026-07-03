const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // Store Profile
  shopName: { type: String, default: '' },
  tagline: { type: String, default: '' },
  businessType: { type: String, default: 'Retail' },
  location: { type: String, default: '' },
  city: { type: String, default: '' },
  whatsappNumber: { type: String, default: '' },
  instagramHandle: { type: String, default: '' },

  // AI Preferences
  preferences: {
    defaultLanguage: { type: String, default: 'Hinglish' },
    defaultAudience: { type: String, default: 'General Public' },
    defaultPriceRange: { type: String, default: '₹100 – ₹500' },
    toneStyle: { type: String, default: 'Friendly' },
    includeEmojis: { type: Boolean, default: true },
    includeShopName: { type: Boolean, default: true },
    locationHashtags: { type: Boolean, default: true },
  },

  // Notifications
  notifications: {
    festivalReminders: { type: Boolean, default: true },
    weeklySummary: { type: Boolean, default: false },
    whatsappReport: { type: Boolean, default: false },
  },
}, { timestamps: true });

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
