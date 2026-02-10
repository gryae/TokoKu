const express = require('express');
const router = express.Router();

const controller = require('./item_harga.controller');
const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');

router.post(
  '/',
  auth,
  permit('master_item'),
  controller.create
);

router.get(
  '/:itemId',
  auth,
  permit('master_item'),
  controller.getByItem
);

module.exports = router;
