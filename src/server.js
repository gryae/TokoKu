const app = require('./app');
const sequelize = require('./config/database');

//LOAD DB
require('./modules/auth/user.model');
require('./modules/auth/user.model');
require('./modules/auth/role.model');
require('./modules/auth/permission.model');
require('./modules/auth/role_permission.model');
require('./modules/auth/associations');
require('./modules/master/gudang.model');
require('./modules/master/satuan.model');
require('./modules/master/item.model');
require('./modules/master/item_satuan.model');
require('./modules/master/associations');
require('./modules/master/item_harga.model');
require('./modules/master/item_diskon.model');
require('./modules/inventory/stock_mutation.model');
require('./modules/inventory/associations');
require('./modules/purchase/supplier.model');
require('./modules/purchase/purchase_header.model');
require('./modules/purchase/purchase_detail.model');
require('./modules/purchase/associations');
require('./modules/purchase/purchase_payment.model');
require('./modules/sales/customer.model');
require('./modules/sales/sales_header.model');
require('./modules/sales/sales_detail.model');
require('./modules/sales/sales_payment.model');
require('./modules/sales/associations')






const seedAuth = require('./modules/auth/seed');

const PORT = process.env.PORT || 3000;




(async () => {
  try {
await sequelize.authenticate();
    console.log('Database connected');

    await sequelize.sync();
    console.log('Database synced');
    await seedAuth();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('DB connection failed', err);
  }
})();
