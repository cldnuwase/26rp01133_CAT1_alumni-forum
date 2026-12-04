const express = require('express');
const router = express.Router();
const cc = require('../controllers/commentController');
const { authenticate } = require('../middleware/auth');

router.get('/:discussionId', cc.getByDiscussion);
router.post('/:discussionId', authenticate, cc.create);
router.put('/:id', authenticate, cc.update);
router.delete('/:id', authenticate, cc.remove);
router.post('/:id/like', authenticate, cc.like);

module.exports = router;
