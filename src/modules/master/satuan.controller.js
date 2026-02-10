const service = require('./satuan.service');

exports.create = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  const data = await service.findAll();
  res.json(data);
};
