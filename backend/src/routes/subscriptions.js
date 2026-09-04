const express = require('express');
const router = express.Router();
const {
  getMySubscriptions,
  checkSubscription,
  subscribe,
  cancelSubscription,
} = require('../controllers/subscriptionController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/my', getMySubscriptions);
router.get('/check/:apiId', checkSubscription);
router.post('/subscribe', subscribe);
router.put('/:id/cancel', cancelSubscription);

module.exports = router;
