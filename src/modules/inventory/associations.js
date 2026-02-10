const StockMutation = require('./stock_mutation.model');
const Item = require('../master/item.model');
const Gudang = require('../master/gudang.model');

StockMutation.belongsTo(Item, {
  foreignKey: 'item_id',
  as: 'item'
});

StockMutation.belongsTo(Gudang, {
  foreignKey: 'gudang_id',
  as: 'gudang'
});
