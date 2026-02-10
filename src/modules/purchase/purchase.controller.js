const service = require('./purchase.service');

exports.create = async (req, res) => {
  try {
    const data = await service.createPurchase(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req,res) => {
  res.json(await service.findAll());
};