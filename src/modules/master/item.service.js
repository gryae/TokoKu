const Item = require('./item.model');
const Satuan = require('./satuan.model');

exports.create = async (data) => {
  // pastikan satuan valid
  const satuan = await Satuan.findByPk(data.satuan_id);
  if (!satuan) throw new Error('Satuan tidak valid');

  return Item.create(data);
};

exports.findAll = async () => {
  return Item.findAll({
    include: {
      model: Satuan,
      as: 'satuan',
      attributes: ['id', 'kode', 'nama']
    },
    order: [['nama', 'ASC']]
  });
};
