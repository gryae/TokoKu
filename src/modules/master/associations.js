const Item = require('./item.model');
const Satuan = require('./satuan.model');
const ItemSatuan = require('./item_satuan.model');
const ItemHarga = require('./item_harga.model');
const ItemDiskon = require('./item_diskon.model');


// item → satuan dasar
Item.belongsTo(Satuan, {
  foreignKey: 'satuan_id',
  as: 'satuan'
});

// item → multi satuan
Item.belongsToMany(Satuan, {
  through: ItemSatuan,
  foreignKey: 'item_id',
  otherKey: 'satuan_id',
  as: 'satuans'
});

Satuan.belongsToMany(Item, {
  through: ItemSatuan,
  foreignKey: 'satuan_id',
  otherKey: 'item_id'
});

// 🔴 TAMBAHAN PENTING (INI YANG KURANG)
ItemSatuan.belongsTo(Satuan, {
  foreignKey: 'satuan_id',
  as: 'satuan'
});

ItemSatuan.belongsTo(Item, {
  foreignKey: 'item_id',
  as: 'item'
});

ItemHarga.belongsTo(Item, {
  foreignKey: 'item_id',
  as: 'item'
});

ItemHarga.belongsTo(Satuan, {
  foreignKey: 'satuan_id',
  as: 'satuan'
});

Item.hasMany(ItemHarga, {
  foreignKey: 'item_id',
  as: 'hargas'
});

Item.hasOne(ItemDiskon, {
  foreignKey: 'item_id',
  as: 'diskon'
});

ItemDiskon.belongsTo(Item, {
  foreignKey: 'item_id',
  as: 'item'
});