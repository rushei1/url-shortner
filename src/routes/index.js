const express = require('express');
const shortenRouter = require('./shorten');
const redirectRouter = require('./redirect');
const analyticsRouter = require('./analytics');

const router = express.Router();

router.use('/api/shorten', shortenRouter);
router.use('/api/analytics', analyticsRouter);
router.use('/', redirectRouter);

module.exports = router;
