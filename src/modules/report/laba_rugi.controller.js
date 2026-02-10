const service = require('./laba_rugi.service');

exports.get = async (req, res) => {
  try {
    const { from, to } = req.query;

    if (!from || !to) {
      return res.status(400).json({ error: 'from & to wajib diisi' });
    }

    const data = await service.getLabaRugi(from, to);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal hitung laba rugi' });
  }
};
