const { Op } = require('sequelize');
const StockMutation = require('../inventory/stock_mutation.model');
const Item = require('../master/item.model');
const Gudang = require('../master/gudang.model');

exports.getStockCard = async ({
  item_id,
  gudang_id,
  start_date,
  end_date
}) => {
  return StockMutation.findAll({
    where: {
      item_id,
      gudang_id,
      tanggal: {
        [Op.between]: [start_date, end_date]
      }
    },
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
    order: [['tanggal', 'ASC']]
  });
};
