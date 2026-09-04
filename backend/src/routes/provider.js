const express = require('express');
const router = express.Router();
const {
  getProviderOverview,
  getMyApis,
  createApi,
  updateApi,
  deleteApi,
  duplicateApi,
  getEndpoints,
  createEndpoint,
  updateEndpoint,
  deleteEndpoint,
  getSubscribers,
  getRevenueDetails,
  testApiHealth,
} = require('../controllers/providerController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('provider', 'admin'));

router.get('/overview', getProviderOverview);
router.get('/apis', getMyApis);
router.post('/apis', createApi);
router.put('/apis/:id', updateApi);
router.delete('/apis/:id', deleteApi);
router.post('/apis/:id/duplicate', duplicateApi);

router.get('/apis/:apiId/endpoints', getEndpoints);
router.post('/apis/:apiId/endpoints', createEndpoint);
router.put('/endpoints/:id', updateEndpoint);
router.delete('/endpoints/:id', deleteEndpoint);

router.get('/subscribers', getSubscribers);
router.get('/revenue', getRevenueDetails);
router.post('/apis/:id/health-check', testApiHealth);

module.exports = router;
