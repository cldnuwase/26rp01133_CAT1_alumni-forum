const express = require('express');
const router = express.Router();
const cat = require('../controllers/categoryController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', cat.getAll);
router.post('/', authenticate, authorize('system_admin'), cat.create);
router.delete('/:id', authenticate, authorize('system_admin'), cat.remove);

module.exports = router;
