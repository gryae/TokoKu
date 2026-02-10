const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./stock_summary_report.controller');

router.get(
  '/stock-summary',
  auth,
  permit('laporan'),
  controller.getReport
);

module.exports = router;
