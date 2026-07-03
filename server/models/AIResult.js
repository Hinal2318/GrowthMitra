const mongoose = require('mongoose');

const aiResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  type: {
    type: String,
    required: true,
  },
  input: {
    type: Object,
    required: true,
  },
  output: {
    type: Object,
    required: true,
  },
}, {
  timestamps: true,
});

const AIResult = mongoose.model('AIResult', aiResultSchema);
module.exports = AIResult;
