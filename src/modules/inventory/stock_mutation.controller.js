const { Op } = require('sequelize');
const StockMutation = require('./stock_mutation.model');
const Item = require('../master/item.model');
const Gudang = require('../master/gudang.model');
const stockService = require('./stock.service');

exports.list = async (req, res) => {
  try {
    const where = {};

    if (req.query.type === 'IN') {
      where.qty_in = { [Op.gt]: 0 };
    }

    if (req.query.type === 'OUT') {
      where.qty_out = { [Op.gt]: 0 };
    }

    if (req.query.item_id) {
      where.item_id = req.query.item_id;
    }

    if (req.query.gudang_id) {
      where.gudang_id = req.query.gudang_id;
    }

    const data = await StockMutation.findAll({
      where,
      include: [
        { model: Item, as: 'item', attributes: ['kode', 'nama'] },
        { model: Gudang, as: 'gudang', attributes: ['kode', 'nama'] }
      ],
      order: [['tanggal', 'DESC']],
      limit: 50
    });

    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


exports.getStokAkhir = async (req, res) => {
  try {
    const data = await stockService.getStokAkhir();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal ambil stok akhir' });
  }
};
