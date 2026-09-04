const express = require('express');
const router = express.Router();
const {
  getMyKeys,
  generateKey,
  revokeKey,
  regenerateKey,
} = require('../controllers/apiKeyController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', getMyKeys);
router.post('/', generateKey);
router.put('/:id/revoke', revokeKey);
router.post('/:id/regenerate', regenerateKey);

module.exports = router;
