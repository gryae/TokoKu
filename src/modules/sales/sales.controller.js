const service = require('./sales.service');

exports.create = async (req, res) => {
  try {
    const data = await service.createSales(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
