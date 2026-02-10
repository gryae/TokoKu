const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const controller = require('./purchase.controller');

router.post('/', auth, permit('pembelian'), controller.create);
router.get('/', auth, permit('pembelian'), controller.getAll);

module.exports = router;
