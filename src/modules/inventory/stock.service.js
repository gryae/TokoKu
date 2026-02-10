const StockMutation = require('./stock_mutation.model');
const Item = require('../master/item.model');
const Gudang = require('../master/gudang.model');
const { Sequelize } = require('sequelize');

exports.mutate = async ({
  item_id,
  gudang_id,
  qty,
  type,
  ref_type,
  ref_id,
  keterangan
}) => {

  // ❗ Validasi qty
  if (qty < 0) {
    throw new Error('Qty tidak boleh negatif');
  }

  // ❗ Qty = 0 HANYA BOLEH untuk STOCK_OPNAME
  if (qty === 0 && ref_type !== 'STOCK_OPNAME') {
    throw new Error('Qty harus > 0');
  }

  return StockMutation.create({
    item_id,
    gudang_id,
    qty_in: type === 'IN' ? qty : 0,
    qty_out: type === 'OUT' ? qty : 0,
    ref_type,
    ref_id,
    keterangan
  });
};

exports.getStock = async (item_id, gudang_id) => {
  const result = await StockMutation.findAll({
    where: { item_id, gudang_id },
    attributes: [
      [
        StockMutation.sequelize.fn(
          'SUM',
          StockMutation.sequelize.literal('qty_in - qty_out')
        ),
        'stok'
      ]
    ]
  });

  return result[0].get('stok') || 0;
};


exports.getStokAkhir = async () => {
  return StockMutation.findAll({
    attributes: [
      'item_id',
      'gudang_id',
      [
        Sequelize.fn(
          'SUM',
          Sequelize.literal('qty_in - qty_out')
        ),
        'stok'
      ]
    ],
    include: [
      { model: Item, as: 'item', attributes: ['kode', 'nama'] },
      { model: Gudang, as: 'gudang', attributes: ['nama'] }
    ],
    group: ['item_id', 'gudang_id']
  });
};