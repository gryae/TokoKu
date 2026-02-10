const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./purchase_payment.controller');

router.post(
  '/',
  auth,
  permit('pembelian'),
  controller.pay
);

// 🔥 GET payment history per purchase
router.get(
  '/:purchase_id',
  auth,
  permit('pembelian'),
  controller.getByPurchase
);


module.exports = router;
