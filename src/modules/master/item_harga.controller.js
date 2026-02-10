const service = require('./item_harga.service');

exports.create = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getByItem = async (req, res) => {
  const data = await service.getByItem(req.params.itemId);
  res.json(data);
};
