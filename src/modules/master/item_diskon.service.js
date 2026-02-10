const ItemDiskon = require('./item_diskon.model');
const Item = require('./item.model');

exports.setDiskon = async (data) => {
  const item = await Item.findByPk(data.item_id);
  if (!item) throw new Error('Item tidak ditemukan');

  const [diskon] = await ItemDiskon.findOrCreate({
    where: { item_id: data.item_id },
    defaults: data
  });

  if (!diskon.isNewRecord) {
    await diskon.update(data);
  }

  return diskon;
};

exports.getByItem = async (itemId) => {
  return ItemDiskon.findOne({
    where: { item_id: itemId }
  });
};
