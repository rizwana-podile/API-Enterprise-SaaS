const express = require('express');
const router = express.Router();
const { getBillingHistory, getInvoiceDetails } = require('../controllers/billingController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/history', getBillingHistory);
router.get('/invoices/:id', getInvoiceDetails);

module.exports = router;
