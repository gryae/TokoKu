const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./stock_mutation.controller');

router.get(
  '/',
  auth,
  permit('inventory'),
  controller.list
);

router.get(
  '/stok-akhir',
  auth,
  permit('inventory'),
  controller.getStokAkhir
);

module.exports = router;
