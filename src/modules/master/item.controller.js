const service = require('./item.service');

exports.create = async (req, res) => {
  try {
    const payload = req.body;

    if (req.file) {
      payload.image = `/uploads/items/${req.file.filename}`;
    }

    const data = await service.create(payload);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


exports.getAll = async (req, res) => {
  const data = await service.findAll();
  res.json(data);
};
