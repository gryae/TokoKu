const express = require('express');
const router = express.Router();

const controller = require('./satuan.controller');
const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');

router.post(
  '/',
  auth,
  permit('master_item'),
  controller.create
);

router.get(
  '/',
  auth,
  permit('master_item'),
  controller.getAll
);

module.exports = router;
