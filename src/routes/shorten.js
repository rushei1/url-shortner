const express = require('express');
const router = express.Router();
const shortenController = require('../controllers/shortenController');
const { shortenValidations, handleValidationErrors } = require('../middleware/validate');

router.post('/', shortenValidations, handleValidationErrors, shortenController.create);

module.exports = router;
