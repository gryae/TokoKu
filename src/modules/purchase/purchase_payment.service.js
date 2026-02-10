const sequelize = require('../../config/database');
const PurchaseHeader = require('./purchase_header.model');
const PurchasePayment = require('./purchase_payment.model');

exports.pay = async (data) => {
  const t = await sequelize.transaction();

  try {
    const purchase = await PurchaseHeader.findByPk(data.purchase_id, {
      include: ['payments']
    });

    if (!purchase) throw new Error('Invoice pembelian tidak ditemukan');

    const totalBayar = purchase.payments
      .reduce((sum, p) => sum + Number(p.jumlah), 0);

    const sisa = Number(purchase.total) - totalBayar;

    if (data.jumlah > sisa)
      throw new Error('Jumlah bayar melebihi sisa hutang');

    await PurchasePayment.create({
      purchase_id: data.purchase_id,
      jumlah: data.jumlah,
      metode: data.metode,
      keterangan: data.keterangan
    }, { transaction: t });

    const sisaAkhir = sisa - data.jumlah;

    if (sisaAkhir === 0) {
      await purchase.update({ status: 'PAID' }, { transaction: t });
    }

    await t.commit();
    return { sisa_hutang: sisaAkhir };
  } catch (err) {
    await t.rollback();
    throw err;
  }
};


exports.getByPurchase = async (purchase_id) => {
  return PurchasePayment.findAll({
    where: { purchase_id },
    order: [['tanggal', 'ASC']]
  });
};