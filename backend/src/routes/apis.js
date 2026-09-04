const express = require('express');
const router = express.Router();
const {
  getMarketplaceApis,
  getFeaturedApis,
  getApiBySlug,
} = require('../controllers/apiController');

router.get('/', getMarketplaceApis);
router.get('/featured', getFeaturedApis);
router.get('/:slug', getApiBySlug);

module.exports = router;
