const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./sales.controller');

router.post(
  '/',
  auth,
  permit('penjualan'),
  controller.create
);

module.exports = router;
