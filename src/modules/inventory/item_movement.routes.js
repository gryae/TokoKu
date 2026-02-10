const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const service = require('./item_movement.service');

router.post(
  '/masuk',
  auth,
  permit('inventory'),
  async (req, res) => {
    try {
      const data = await service.itemMasuk(req.body);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.post(
  '/keluar',
  auth,
  permit('inventory'),
  async (req, res) => {
    try {
      const data = await service.itemKeluar(req.body);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
