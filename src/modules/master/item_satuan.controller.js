const service = require('./item_satuan.service');

exports.add = async (req, res) => {
  try {
    const data = await service.addSatuan(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getByItem = async (req, res) => {
  const data = await service.getByItem(req.params.itemId);
  res.json(data);
};
