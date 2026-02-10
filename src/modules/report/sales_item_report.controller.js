const service = require('./sales_item_report.service');

exports.getReport = async (req, res) => {
  try {
    const data = await service.getSalesPerItem(req.query);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
