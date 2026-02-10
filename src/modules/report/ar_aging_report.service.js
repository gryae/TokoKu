const { Op, literal } = require('sequelize');
const SalesHeader = require('../sales/sales_header.model');
const Customer = require('../sales/customer.model');

exports.getARAging = async () => {
  const data = await SalesHeader.findAll({
    attributes: [
      'id',
      'invoice_no',
      'tanggal',
      'total',
      [
        literal(`(
          SELECT IFNULL(SUM(jumlah),0)
          FROM sales_payments
          WHERE sales_id = sales_headers.id
        )`),
        'total_bayar'
      ],
      [
        literal(`DATEDIFF(CURDATE(), tanggal)`),
        'umur_hari'
      ]
    ],
    include: [
      {
        model: Customer,
        as: 'customer',
        attributes: ['kode', 'nama']
      }
    ],
    where: {
      status: 'CREDIT'
    }
  });

  return data.map(row => {
    const sisa = row.total - row.get('total_bayar');
    return {
      invoice_no: row.invoice_no,
      customer: row.customer,
      tanggal: row.tanggal,
      total: row.total,
      sisa,
      umur_hari: row.get('umur_hari')
    };
  });
};
