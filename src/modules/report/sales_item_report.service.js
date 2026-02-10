const { Op, fn, col } = require('sequelize');
const SalesDetail = require('../sales/sales_detail.model');
const SalesHeader = require('../sales/sales_header.model');
const Item = require('../master/item.model');

exports.getSalesPerItem = async ({ start_date, end_date }) => {
  return SalesDetail.findAll({
    attributes: [
      'item_id',
      [fn('SUM', col('qty')), 'total_qty'],
      [fn('SUM', col('subtotal')), 'total_omzet']
    ],
    include: [
      {
        model: Item,
        as: 'item',
        attributes: ['kode', 'nama']
      },
      {
        model: SalesHeader,
        as: 'sales_header',
        attributes: [],
        where: {
          tanggal: {
            [Op.between]: [start_date, end_date]
          }
        }
      }
    ],
    group: ['item_id'],
    order: [[fn('SUM', col('subtotal')), 'DESC']]
  });
};