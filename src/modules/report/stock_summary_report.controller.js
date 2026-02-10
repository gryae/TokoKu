const service = require('./stock_summary_report.service');

exports.getReport = async (req, res) => {
  try {
    const data = await service.getStockSummary();
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
