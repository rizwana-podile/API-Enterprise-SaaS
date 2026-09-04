const express = require('express');
const router = express.Router();
const { handleGatewayRequest } = require('../controllers/gatewayController');

router.all('/:apiSlug/*', handleGatewayRequest);
router.all('/:apiSlug', handleGatewayRequest);

module.exports = router;
