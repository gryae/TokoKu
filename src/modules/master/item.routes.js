const express = require('express');
const router = express.Router();

const controller = require('./item.controller');
const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const upload = require('../../shared/middleware/upload.middleware');

router.post(
  '/',
  auth,
  permit('master_item'),
  upload.single('image'),
  controller.create
);

router.get(
  '/',
  auth,
  permit('master_item'),
  controller.getAll
);

module.exports = router;
