const express = require('express');
const authMiddleware = require('../middleware/auth');
const roleGuard = require('../middleware/role');
const { verifyFood, claimFood } = require('../controllers/verificationController');

const router = express.Router();
router.use(authMiddleware);

router.put('/verify/:id', roleGuard('volunteer'), verifyFood);
router.put('/claim/:id', roleGuard('ngo'), claimFood);

module.exports = router;
