const Festival = require('../models/Festival');

// @desc    Get all future festivals
// @route   GET /api/festivals
// @access  Private
const getAllFestivals = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get all festivals on or after today
    const festivals = await Festival.find({ date: { $gte: today } }).sort({ date: 1 });

    // Compute daysLeft dynamically
    const festivalsWithDaysLeft = festivals.map(festival => {
      const festivalDate = new Date(festival.date);
      const diffTime = Math.abs(festivalDate - today);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      return {
        ...festival.toObject(),
        daysLeft: diffDays
      };
    });

    res.status(200).json(festivalsWithDaysLeft);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllFestivals
};
