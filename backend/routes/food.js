const express = require('express');
const authMiddleware = require('../middleware/auth');
const roleGuard = require('../middleware/role');
const { createFood, getDonorFoods, getAllFoods, getVerifiedFoods } = require('../controllers/foodController');

const router = express.Router();
router.use(authMiddleware);

router.post('/', roleGuard('donor'), createFood);
router.get('/my', roleGuard('donor'), getDonorFoods);
router.get('/all', roleGuard('volunteer'), getAllFoods);
router.get('/verified', roleGuard('ngo'), getVerifiedFoods);

module.exports = router;
