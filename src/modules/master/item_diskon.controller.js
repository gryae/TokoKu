const service = require('./item_diskon.service');

exports.set = async (req, res) => {
  try {
    const data = await service.setDiskon(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getByItem = async (req, res) => {
  const data = await service.getByItem(req.params.itemId);
  res.json(data);
};
