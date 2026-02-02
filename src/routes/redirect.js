const express = require('express');
const router = express.Router();
const redirectController = require('../controllers/redirectController');

router.get('/', redirectController.home);
router.get('/analytics/:slug', redirectController.analyticsPage);
router.get('/:slug', redirectController.redirect);

module.exports = router;
