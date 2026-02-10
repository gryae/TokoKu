const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./pricing.controller');

router.post(
  '/preview',
  auth,
  permit('penjualan'),
  controller.getHarga
);

module.exports = router;
