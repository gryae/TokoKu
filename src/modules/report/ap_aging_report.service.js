const { Op, fn, col, literal } = require('sequelize');
const PurchaseHeader = require('../purchase/purchase_header.model');
const PurchasePayment = require('../purchase/purchase_payment.model');
const Supplier = require('../purchase/supplier.model');

exports.getAPAging = async () => {
  const data = await PurchaseHeader.findAll({
    attributes: [
      'id',
      'invoice_no',
      'tanggal',
      'total',
      [
        literal(`(
          SELECT IFNULL(SUM(jumlah),0)
          FROM purchase_payments
          WHERE purchase_id = purchase_headers.id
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
        model: Supplier,
        as: 'supplier',
        attributes: ['kode', 'nama']
      }
    ],
    where: {
      status: { [Op.ne]: 'PAID' }
    }
  });

  return data.map(row => {
    const sisa = row.total - row.get('total_bayar');
    return {
      invoice_no: row.invoice_no,
      supplier: row.supplier,
      tanggal: row.tanggal,
      total: row.total,
      sisa,
      umur_hari: row.get('umur_hari')
    };
  });
};
