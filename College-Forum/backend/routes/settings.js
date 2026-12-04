const express = require('express');
const router = express.Router();
const sc = require('../controllers/settingsController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', sc.getAll);
router.put('/', authenticate, authorize('admin'), sc.update);

module.exports = router;