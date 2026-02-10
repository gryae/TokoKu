const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./sales_item_report.controller');

router.get(
  '/sales-per-item',
  auth,
  permit('laporan'),
  controller.getReport
);

module.exports = router;
