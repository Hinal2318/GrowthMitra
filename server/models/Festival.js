const mongoose = require('mongoose');

const festivalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  category: {
    type: String,
  },
  suggestedProducts: [{
    type: String,
  }],
  region: {
    type: String,
  },
});

const Festival = mongoose.model('Festival', festivalSchema);
module.exports = Festival;
