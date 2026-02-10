const ItemHarga = require('./item_harga.model');
const Item = require('./item.model');
const Satuan = require('./satuan.model');

exports.create = async (data) => {
  const item = await Item.findByPk(data.item_id);
  if (!item) throw new Error('Item tidak ditemukan');

  const satuan = await Satuan.findByPk(data.satuan_id);
  if (!satuan) throw new Error('Satuan tidak ditemukan');

  return ItemHarga.create(data);
};

exports.getByItem = async (itemId) => {
  return ItemHarga.findAll({
    where: { item_id: itemId },
    include: [
      { model: Satuan, as: 'satuan', attributes: ['kode', 'nama'] }
    ],
    order: [['qty_min', 'ASC']]
  });
};
