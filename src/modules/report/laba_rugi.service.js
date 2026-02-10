const Sale = require('../sales/sales.model');
const PurchaseDetail = require('../purchase/purchase_detail.model');
const { Op, Sequelize } = require('sequelize');

exports.getLabaRugi = async (from, to) => {
  // 🔹 TOTAL PENJUALAN
  const penjualan = await Sale.sum('total', {
    where: {
      tanggal: {
        [Op.between]: [from, to]
      }
    }
  }) || 0;

  // 🔹 TOTAL HPP (ambil dari pembelian)
  const hpp = await PurchaseDetail.sum(
    Sequelize.literal('qty * harga'),
    {
      where: {
        createdAt: {
          [Op.between]: [from, to]
        }
      }
    }
  ) || 0;

  const biaya = 0; // versi awal

  return {
    penjualan,
    hpp,
    biaya,
    laba_kotor: penjualan - hpp,
    laba_bersih: penjualan - hpp - biaya
  };
};
