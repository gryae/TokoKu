const ItemHarga = require('../master/item_harga.model');
const ItemDiskon = require('../master/item_diskon.model');
const { Op } = require('sequelize');


function hitungDiskonBertingkat(harga, diskon) {
  let result = harga;
  if (diskon?.diskon1) result *= (100 - diskon.diskon1) / 100;
  if (diskon?.diskon2) result *= (100 - diskon.diskon2) / 100;
  if (diskon?.diskon3) result *= (100 - diskon.diskon3) / 100;
  return Math.round(result);
}

exports.getHarga = async ({
  item_id,
  satuan_id,
  qty,
  customer_level
}) => {
  // 1️⃣ Cari harga terbaik
  const harga = await ItemHarga.findOne({
    where: {
      item_id,
      satuan_id,
      level_pelanggan: customer_level,
      qty_min: { [Op.lte]: qty }
    },
    order: [['qty_min', 'DESC']]
  });

  if (!harga) throw new Error('Harga tidak ditemukan');

  // 2️⃣ Ambil diskon item
  const diskon = await ItemDiskon.findOne({
    where: { item_id }
  });

  // 3️⃣ Hitung diskon bertingkat
  const hargaFinal = hitungDiskonBertingkat(
    harga.harga,
    diskon
  );

  return {
    harga_awal: Number(harga.harga),
    harga_setelah_diskon: hargaFinal,
    subtotal: hargaFinal * qty
  };
};
