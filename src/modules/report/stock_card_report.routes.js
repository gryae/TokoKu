const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./stock_card_report.controller');

router.get(
  '/stock-card',
  auth,
  permit('laporan'),
  controller.getReport
);

module.exports = router;
