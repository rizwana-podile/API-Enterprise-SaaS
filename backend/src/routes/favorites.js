const express = require('express');
const router = express.Router();
const { getMyFavorites, toggleFavorite, checkFavorite } = require('../controllers/favoriteController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', getMyFavorites);
router.post('/toggle/:apiId', toggleFavorite);
router.get('/check/:apiId', checkFavorite);

module.exports = router;
