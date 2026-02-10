const sequelize = require('../../config/database');
const PurchaseHeader = require('./purchase_header.model');
const PurchaseDetail = require('./purchase_detail.model');
const stockService = require('../inventory/stock.service');

exports.createPurchase = async (payload) => {
  const t = await sequelize.transaction();

  try {
    let total = 0;

    const header = await PurchaseHeader.create({
      invoice_no: payload.invoice_no,
      supplier_id: payload.supplier_id
    }, { transaction: t });

    for (const d of payload.items) {
      const subtotal = d.qty * d.harga;
      total += subtotal;

      await PurchaseDetail.create({
        purchase_id: header.id,
        item_id: d.item_id,
        gudang_id: d.gudang_id,
        qty: d.qty,
        harga: d.harga,
        subtotal
      }, { transaction: t });

      // 🔥 STOK MASUK
      await stockService.mutate({
        item_id: d.item_id,
        gudang_id: d.gudang_id,
        qty: d.qty,
        type: 'IN',
        ref_type: 'PEMBELIAN',
        ref_id: header.id,
        keterangan: `Pembelian ${payload.invoice_no}`
      });
    }

    await header.update({ total }, { transaction: t });

    await t.commit();
    return header;
  } catch (err) {
    await t.rollback();
    throw err;
  }
};


exports.findAll = () => PurchaseHeader.findAll({ order: [['invoice_no','ASC']] });
