const { fn, col, literal } = require('sequelize');
const StockMutation = require('../inventory/stock_mutation.model');
const Item = require('../master/item.model');
const Gudang = require('../master/gudang.model');

exports.getStockSummary = async () => {
  return StockMutation.findAll({
    attributes: [
      'item_id',
      'gudang_id',
      [literal('SUM(qty_in - qty_out)'), 'stok_akhir']
    ],
    include: [
      {
        model: Item,
        as: 'item',
        attributes: ['kode', 'nama']
      },
      {
        model: Gudang,
        as: 'gudang',
        attributes: ['kode', 'nama']
      }
    ],
    group: ['item_id', 'gudang_id'],
    order: [['item_id', 'ASC']]
  });
};
