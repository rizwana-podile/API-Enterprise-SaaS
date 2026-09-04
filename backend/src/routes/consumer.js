const express = require('express');
const router = express.Router();
const { getConsumerOverview } = require('../controllers/consumerController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/overview', getConsumerOverview);

module.exports = router;
