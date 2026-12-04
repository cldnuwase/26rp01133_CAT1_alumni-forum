const express = require('express');
const router = express.Router();
const dc = require('../controllers/discussionController');
const { authenticate } = require('../middleware/auth');

router.get('/trending', dc.getTrending);
router.get('/', dc.getAll);
router.get('/:id', dc.getById);
router.post('/', authenticate, dc.create);
router.put('/:id', authenticate, dc.update);
router.delete('/:id', authenticate, dc.remove);

module.exports = router;
