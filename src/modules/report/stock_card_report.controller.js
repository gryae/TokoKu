const service = require('./stock_card_report.service');

exports.getReport = async (req, res) => {
  try {
    const data = await service.getStockCard(req.query);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
