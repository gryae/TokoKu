const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./ar_aging_report.controller');

router.get(
  '/ar-aging',
  auth,
  permit('laporan'),
  controller.getReport
);

module.exports = router;
