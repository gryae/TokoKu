const PurchaseHeader = require('./purchase_header.model');
const PurchaseDetail = require('./purchase_detail.model');
const Supplier = require('./supplier.model');
const Item = require('../master/item.model');
const Gudang = require('../master/gudang.model');
const PurchasePayment = require('./purchase_payment.model');


PurchaseHeader.belongsTo(Supplier, { foreignKey: 'supplier_id', as: 'supplier' });
PurchaseHeader.hasMany(PurchaseDetail, { foreignKey: 'purchase_id', as: 'details' });

PurchaseDetail.belongsTo(Item, { foreignKey: 'item_id', as: 'item' });
PurchaseDetail.belongsTo(Gudang, { foreignKey: 'gudang_id', as: 'gudang' });

PurchaseHeader.hasMany(PurchasePayment, {
  foreignKey: 'purchase_id',
  as: 'payments'
});

PurchasePayment.belongsTo(PurchaseHeader, {
  foreignKey: 'purchase_id',
  as: 'purchase'
});