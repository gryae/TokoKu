const service = require('./sales_report.service');

exports.getSalesReport = async (req, res) => {
  try {
    const data = await service.getSalesReport(req.query);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
