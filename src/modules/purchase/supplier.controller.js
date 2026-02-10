const service = require('./supplier.service');

exports.create = async (req,res) => {
  try { res.json(await service.create(req.body)); }
  catch(e){ res.status(400).json({ error: e.message }); }
};

exports.getAll = async (req,res) => {
  res.json(await service.findAll());
};
