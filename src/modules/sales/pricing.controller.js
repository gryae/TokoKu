const service = require('./pricing.service');

exports.getHarga = async (req, res) => {
  try {
    const data = await service.getHarga(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
