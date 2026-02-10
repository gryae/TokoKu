const sequelize = require('../../config/database');
const SalesHeader = require('./sales_header.model');
const SalesDetail = require('./sales_detail.model');
const SalesPayment = require('./sales_payment.model');
const pricingService = require('./pricing.service');
const stockService = require('../inventory/stock.service');
const { Op } = require('sequelize');


exports.createSales = async (payload) => {
  const t = await sequelize.transaction();

  try {
    let total = 0;

 const invoice_no = await generateInvoiceNo(payload.tanggal);

const header = await SalesHeader.create({
  invoice_no,
  tanggal: payload.tanggal,
  customer_id: payload.customer_id || null,
  status: 'OPEN'
}, { transaction: t });


    for (const d of payload.items) {
      if (!d.satuan_id) {
  throw new Error(`Satuan belum ditentukan untuk item ${d.item_id}`);
}

      const price = await pricingService.getHarga({
        item_id: d.item_id,
        satuan_id: d.satuan_id,
        qty: d.qty,
        customer_level: payload.customer_level
      });

      const subtotal = price.subtotal;
      total += subtotal;

      await SalesDetail.create({
        sales_id: header.id,
        item_id: d.item_id,
        gudang_id: d.gudang_id,
        satuan_id: d.satuan_id,
        qty: d.qty,
        harga: price.harga_setelah_diskon,
        subtotal
      }, { transaction: t });

      // 🔥 STOK KELUAR
      await stockService.mutate({
        item_id: d.item_id,
        gudang_id: d.gudang_id,
        qty: d.qty,
        type: 'OUT',
        ref_type: 'PENJUALAN',
        ref_id: header.id,
        keterangan: `Penjualan ${invoice_no}`
      });
    }

    // PAYMENT
    if (payload.payment?.jumlah) {
      await SalesPayment.create({
        sales_id: header.id,
        jumlah: payload.payment.jumlah,
        metode: payload.payment.metode
      }, { transaction: t });

      if (payload.payment.jumlah >= total) {
        await header.update({ status: 'PAID' }, { transaction: t });
      } else {
        await header.update({ status: 'CREDIT' }, { transaction: t });
      }
    }

    await header.update({ total }, { transaction: t });

    await t.commit();
    return {
  id: header.id,
  invoice_no,
  total,
  status: header.status
};
  } catch (err) {
    await t.rollback();
    throw err;
  }
};


async function generateInvoiceNo(tanggal) {
  const dateStr = tanggal.replace(/-/g, ''); // YYYYMMDD

  const last = await SalesHeader.findOne({
    where: {
      invoice_no: {
        [Op.like]: `PJ-${dateStr}-%`
      }
    },
    order: [['invoice_no', 'DESC']]
  });

  let seq = 1;
  if (last) {
    const lastSeq = parseInt(last.invoice_no.split('-')[2]);
    seq = lastSeq + 1;
  }

  return `PJ-${dateStr}-${String(seq).padStart(4, '0')}`;
}