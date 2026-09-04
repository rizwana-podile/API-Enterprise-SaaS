const express = require('express');
const router = express.Router();
const { getMyUsageLogs, getMyUsageStats } = require('../controllers/usageController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/logs', getMyUsageLogs);
router.get('/stats', getMyUsageStats);

module.exports = router;
