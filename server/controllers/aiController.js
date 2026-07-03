const AIResult = require('../models/AIResult');
const User = require('../models/User');
const {
  generateFestivalStrategy: geminiStrategy,
  generateMarketingContent: geminiMarketing,
  generateSalesStrategy: geminiSales,
} = require('../services/aiService');

// @desc    Get AI history for user (real counts)
// @route   GET /api/ai/history
// @access  Private
const getHistory = async (req, res) => {
  try {
    const history = await AIResult.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(10);
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get AI result counts per type
// @route   GET /api/ai/counts
// @access  Private
const getCounts = async (req, res) => {
  try {
    const [strategies, marketing, festivals] = await Promise.all([
      AIResult.countDocuments({ userId: req.user._id, type: 'strategy' }),
      AIResult.countDocuments({ userId: req.user._id, type: 'marketing' }),
      AIResult.countDocuments({ userId: req.user._id, type: 'festival' }),
    ]);
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayCount = await AIResult.countDocuments({ 
      userId: req.user._id, 
      createdAt: { $gte: startOfToday } 
    });

    res.status(200).json({ strategies, marketing, festivals, total: strategies + marketing + festivals, todayCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete ALL AI history for user
// @route   DELETE /api/ai/history/all
// @access  Private
const deleteAllHistory = async (req, res) => {
  try {
    await AIResult.deleteMany({ userId: req.user._id });
    res.status(200).json({ message: 'All AI history cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a history item
// @route   DELETE /api/ai/history/:id
// @access  Private
const deleteHistory = async (req, res) => {
  try {
    const deleted = await AIResult.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!deleted) return res.status(404).json({ message: 'Record not found' });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Generate Gemini festival strategy
// @route   POST /api/ai/festival-strategy
// @access  Private
const festivalStrategy = async (req, res) => {
  try {
    const { festivalName } = req.body;
    if (!festivalName) return res.status(400).json({ message: 'Festival name is required' });

    const user = await User.findById(req.user._id).select('businessType location shopName whatsappNumber');
    const result = await geminiStrategy(festivalName, user.businessType || 'Retail', user.location || 'India', user.shopName, user.whatsappNumber);

    const dbResult = await AIResult.create({
      userId: req.user._id,
      type: 'festival',
      input: { festivalName, businessType: user.businessType, location: user.location },
      output: JSON.stringify(result),
    });

    res.status(200).json({ _id: dbResult._id, festival: festivalName, ...result });
  } catch (error) {
    console.error('Festival strategy error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Generate Gemini marketing content
// @route   POST /api/ai/marketing
// @access  Private
const marketing = async (req, res) => {
  try {
    const { product, festival, offer, targetAudience, language } = req.body;
    if (!product) return res.status(400).json({ message: 'Product name is required' });

    const user = await User.findById(req.user._id).select('shopName whatsappNumber businessType');
    const result = await geminiMarketing(product, festival, offer, targetAudience, language, user.shopName, user.whatsappNumber, user.businessType);

    await AIResult.create({
      userId: req.user._id,
      type: 'marketing',
      input: { product, festival, offer, targetAudience, language },
      output: JSON.stringify(result),
    });

    res.status(200).json(result);
  } catch (error) {
    console.error('Marketing content error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Generate Gemini sales strategy
// @route   POST /api/ai/sales-strategy
// @access  Private
const salesStrategy = async (req, res) => {
  try {
    const { businessType, location, product, targetCustomers, priceRange } = req.body;
    if (!product) return res.status(400).json({ message: 'Product is required' });
    if (!businessType) return res.status(400).json({ message: 'Business type is required' });

    const user = await User.findById(req.user._id).select('shopName whatsappNumber');
    const result = await geminiSales(businessType, location, product, targetCustomers, priceRange, user.shopName, user.whatsappNumber);

    await AIResult.create({
      userId: req.user._id,
      type: 'strategy',
      input: { businessType, location, product, targetCustomers, priceRange },
      output: JSON.stringify(result),
    });

    res.status(200).json(result);
  } catch (error) {
    console.error('Sales strategy error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Manually save AI result
// @route   POST /api/ai/save
// @access  Private
const saveHistory = async (req, res) => {
  try {
    const { type, input, output } = req.body;
    const result = await AIResult.create({
      userId: req.user._id,
      type,
      input,
      output: JSON.stringify(output),
    });
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get aggregated insights
// @route   GET /api/ai/insights
// @access  Private
const getInsights = async (req, res) => {
  try {
    const userId = req.user._id;
    const [strategies, marketing, festivals] = await Promise.all([
      AIResult.countDocuments({ userId, type: 'strategy' }),
      AIResult.countDocuments({ userId, type: 'marketing' }),
      AIResult.countDocuments({ userId, type: 'festival' }),
    ]);

    const festivalResults = await AIResult.find({ userId, type: 'festival' }).select('input');
    
    // Group and count festivals
    const festivalCounts = {};
    festivalResults.forEach(r => {
      const name = r.input?.festivalName;
      if (name) {
        festivalCounts[name] = (festivalCounts[name] || 0) + 1;
      }
    });
    const festivalsCovered = Object.entries(festivalCounts).map(([name, count]) => ({ name, count }));
    
    const plannedFestivals = [...new Set(festivalResults.filter(r => r.input?.isPlanned).map(r => r.input?.festivalName).filter(Boolean))];

    const recentActivity = await AIResult.find({ userId }).sort({ createdAt: -1 }).limit(20);

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayCount = await AIResult.countDocuments({ 
      userId, 
      createdAt: { $gte: startOfToday } 
    });

    // Check recent activity for recommendations
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const hasStrategyThisWeek = await AIResult.exists({ userId, type: 'strategy', createdAt: { $gte: weekAgo } });
    const hasMarketingThisWeek = await AIResult.exists({ userId, type: 'marketing', createdAt: { $gte: weekAgo } });

    res.status(200).json({
      actionsByType: { strategies, marketing, festivals },
      festivalsCovered,
      plannedFestivals,
      recentActivity,
      todayCount,
      hasStrategyThisWeek: !!hasStrategyThisWeek,
      hasMarketingThisWeek: !!hasMarketingThisWeek
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark a festival strategy as planned
// @route   PUT /api/ai/plan-festival/:id
// @access  Private
const planFestival = async (req, res) => {
  try {
    const result = await AIResult.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id, type: 'festival' },
      { $set: { "input.isPlanned": true } },
      { new: true }
    );
    if (!result) return res.status(404).json({ message: 'Record not found' });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getHistory, getCounts, deleteHistory, deleteAllHistory, festivalStrategy, marketing, salesStrategy, saveHistory, getInsights, planFestival };
