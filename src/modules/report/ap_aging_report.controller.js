const service = require('./ap_aging_report.service');

exports.getReport = async (req, res) => {
  try {
    res.json(await service.getAPAging());
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};
