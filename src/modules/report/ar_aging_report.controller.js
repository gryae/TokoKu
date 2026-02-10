const service = require('./ar_aging_report.service');

exports.getReport = async (req, res) => {
  try {
    res.json(await service.getARAging());
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};
