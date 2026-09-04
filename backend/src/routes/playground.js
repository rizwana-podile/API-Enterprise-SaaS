const express = require('express');
const router = express.Router();
const { executePlaygroundRequest } = require('../controllers/playgroundController');
const { optionalAuth } = require('../middleware/auth');

router.post('/execute', optionalAuth, executePlaygroundRequest);

module.exports = router;
