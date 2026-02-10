const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const service = require('./saldo_awal.service');

router.post(
  '/',
  auth,
  permit('master_item'),
  async (req, res) => {
    try {
      const data = await service.setSaldoAwal(req.body);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
