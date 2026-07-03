const express = require('express');
const router = express.Router();
const { getAllFestivals } = require('../controllers/festivalController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAllFestivals);

module.exports = router;
