const express = require('express');
const router = express.Router();

const auth = require('../../shared/middleware/auth.middleware');
const permit = require('../../shared/middleware/permission.middleware');
const service = require('./transfer.service');

router.post(
  '/',
  auth,
  permit('inventory'),
  async (req, res) => {
    try {
      await service.transfer(req.body);
      res.json({ message: 'Transfer berhasil' });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
