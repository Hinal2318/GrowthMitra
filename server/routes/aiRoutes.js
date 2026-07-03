const express = require('express');
const router = express.Router();
const { getHistory, getCounts, deleteHistory, deleteAllHistory, festivalStrategy, marketing, salesStrategy, saveHistory, getInsights, planFestival } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');
const { aiRateLimiter } = require('../middleware/rateLimiter');

router.get('/history', protect, getHistory);
router.get('/counts', protect, getCounts);
router.delete('/history/all', protect, deleteAllHistory);
router.delete('/history/:id', protect, deleteHistory);
router.post('/festival-strategy', protect, aiRateLimiter, festivalStrategy);
router.put('/plan-festival/:id', protect, planFestival);
router.post('/marketing', protect, aiRateLimiter, marketing);
router.post('/sales-strategy', protect, aiRateLimiter, salesStrategy);
router.post('/save', protect, saveHistory);
router.get('/insights', protect, getInsights);

module.exports = router;
