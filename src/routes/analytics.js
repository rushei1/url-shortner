const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { slugParamValidation, handleValidationErrors } = require('../middleware/validate');

router.get('/:slug', slugParamValidation, handleValidationErrors, analyticsController.getAnalytics);

module.exports = router;
