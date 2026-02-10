const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./ap_aging_report.controller');

router.get(
  '/ap-aging',
  auth,
  permit('laporan'),
  controller.getReport
);

module.exports = router;
