const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./laba_rugi.controller');

router.get(
  '/laba-rugi',
  auth,
  permit('laporan'),
  controller.get
);

module.exports = router;
