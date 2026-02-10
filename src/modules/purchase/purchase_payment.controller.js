const service = require('./purchase_payment.service');

exports.pay = async (req, res) => {
  try {
    const data = await service.pay(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};



exports.getByPurchase = async (req, res) => {
  try {
    const { purchase_id } = req.params;
    const data = await service.getByPurchase(purchase_id);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal ambil pembayaran' });
  }
};