const express = require('express');
const router = express.Router();
const {
  getAdminOverview,
  getUsers,
  createUser,
  updateUser,
  toggleUserStatus,
  deleteUser,
  getApis,
  approveApi,
  rejectApi,
  toggleSuspendApi,
  getSubscriptions,
  getTransactions,
  getReports,
  resolveReport,
  getReviews,
  deleteReview,
  getPlatformSettings,
  updatePlatformSettings,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/overview', getAdminOverview);
router.get('/users', getUsers);
router.post('/users', createUser);
router.put('/users/:id', updateUser);
router.put('/users/:id/toggle-status', toggleUserStatus);
router.delete('/users/:id', deleteUser);

router.get('/apis', getApis);
router.put('/apis/:id/approve', approveApi);
router.put('/apis/:id/reject', rejectApi);
router.put('/apis/:id/toggle-suspend', toggleSuspendApi);

router.get('/subscriptions', getSubscriptions);
router.get('/transactions', getTransactions);
router.get('/reports', getReports);
router.put('/reports/:id/resolve', resolveReport);

router.get('/reviews', getReviews);
router.delete('/reviews/:id', deleteReview);

router.get('/settings', getPlatformSettings);
router.put('/settings', updatePlatformSettings);

module.exports = router;
