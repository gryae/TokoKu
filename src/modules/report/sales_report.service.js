const { Op } = require('sequelize');
const SalesHeader = require('../sales/sales_header.model');
const Customer = require('../sales/customer.model');

exports.getSalesReport = async ({ start_date, end_date }) => {
  return SalesHeader.findAll({
    where: {
      tanggal: {
        [Op.between]: [start_date, end_date]
      }
    },
    include: [
      {
        model: Customer,
        as: 'customer',
        attributes: ['kode', 'nama']
      }
    ],
    order: [['tanggal', 'ASC']]
  });
};
