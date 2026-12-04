const express = require('express');
const router = express.Router();
const nc = require('../controllers/notificationController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, nc.getAll);
router.get('/unread-count', authenticate, nc.getUnreadCount);
router.patch('/:id/read', authenticate, nc.markRead);
router.patch('/read-all', authenticate, nc.markAllRead);

module.exports = router;
