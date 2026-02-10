const ItemSatuan = require('./item_satuan.model');
const Item = require('./item.model');
const Satuan = require('./satuan.model');

exports.addSatuan = async (data) => {
  const item = await Item.findByPk(data.item_id);
  if (!item) throw new Error('Item tidak ditemukan');

  const satuan = await Satuan.findByPk(data.satuan_id);
  if (!satuan) throw new Error('Satuan tidak ditemukan');

  return ItemSatuan.create({
    item_id: data.item_id,
    satuan_id: data.satuan_id,
    konversi: data.konversi
  });
};

exports.getByItem = async (itemId) => {
  return ItemSatuan.findAll({
    where: { item_id: itemId },
    include: {
      model: Satuan,
      as: 'satuan',
      attributes: ['id', 'kode', 'nama']
    }
  });
};
