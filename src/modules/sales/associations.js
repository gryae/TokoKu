const SalesHeader = require('./sales_header.model');
const SalesDetail = require('./sales_detail.model');
const SalesPayment = require('./sales_payment.model');
const Customer = require('./customer.model');
const Item = require('../master/item.model');
const Gudang = require('../master/gudang.model');
const Satuan = require('../master/satuan.model');

SalesHeader.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });
SalesHeader.hasMany(SalesDetail, { foreignKey: 'sales_id', as: 'details' });
SalesHeader.hasMany(SalesPayment, { foreignKey: 'sales_id', as: 'payments' });

SalesDetail.belongsTo(Item, { foreignKey: 'item_id', as: 'item' });
SalesDetail.belongsTo(Gudang, { foreignKey: 'gudang_id', as: 'gudang' });
SalesDetail.belongsTo(Satuan, { foreignKey: 'satuan_id', as: 'satuan' });

SalesDetail.belongsTo(SalesHeader, {
  foreignKey: 'sales_id',
  as: 'sales_header'
});
