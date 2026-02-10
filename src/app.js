require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authMiddleware = require('./shared/middleware/auth.middleware');
const auth = require('./shared/middleware/auth.middleware');
const permit = require('./shared/middleware/permission.middleware');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

//Upload Image
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));


// Routes - Auth
const authRoutes = require('./modules/auth/auth.routes');
app.use('/api/auth', authRoutes);

// Routes - Satuans
const satuanRoutes = require('./modules/master/satuan.routes');
app.use('/api/master/satuan', satuanRoutes);

// Routes - Gudangs
const gudangRoutes = require('./modules/master/gudang.routes');
app.use('/api/master/gudang', gudangRoutes);

// Routes - Items
const itemRoutes = require('./modules/master/item.routes');
app.use('/api/master/item', itemRoutes);

// Routes - Item Satuans
const itemSatuanRoutes = require('./modules/master/item_satuan.routes');
app.use('/api/master/item-satuan', itemSatuanRoutes);

// Routes - Item Hargas
const itemHargaRoutes = require('./modules/master/item_harga.routes');
app.use('/api/master/item-harga', itemHargaRoutes);

// Routes - Item Diskons
const itemDiskonRoutes = require('./modules/master/item_diskon.routes');
app.use('/api/master/item-diskon', itemDiskonRoutes);

// Routes - Saldo Awal
const saldoAwalRoutes = require('./modules/inventory/saldo_awal.routes');
app.use('/api/inventory/saldo-awal', saldoAwalRoutes);

// Routes - Item Movement
const itemMovementRoutes = require('./modules/inventory/item_movement.routes');
app.use('/api/inventory/item-movement', itemMovementRoutes);

// Routes - Transfer
const transferRoutes = require('./modules/inventory/transfer.routes');
app.use('/api/inventory/transfer', transferRoutes);

// Routes - Opname
const opnameRoutes = require('./modules/inventory/opname.routes');
app.use('/api/inventory/opname', opnameRoutes);

// Routes - Supplier
const supplierRoutes = require('./modules/purchase/supplier.routes');
app.use('/api/purchase/supplier', supplierRoutes);

// Routes - Purchase
const purchaseRoutes = require('./modules/purchase/purchase.routes');
app.use('/api/purchase', purchaseRoutes);

// Routes - Purchase Payment
const purchasePaymentRoutes = require('./modules/purchase/purchase_payment.routes');
app.use('/api/purchase/payment', purchasePaymentRoutes);

// Routes - Customer
const customerRoutes = require('./modules/sales/customer.routes');
app.use('/api/sales/customer', customerRoutes);

// Routes - Pricing
const pricingRoutes = require('./modules/sales/pricing.routes');
app.use('/api/sales/pricing', pricingRoutes);

// Routes - Sales
const salesRoutes = require('./modules/sales/sales.routes');
app.use('/api/sales', salesRoutes);

// Routes - Sales Report
const salesReportRoutes = require('./modules/report/sales_report.routes');
app.use('/api/report', salesReportRoutes);

// Routes - Sales Item Report
const salesItemReportRoutes = require('./modules/report/sales_item_report.routes');
app.use('/api/report', salesItemReportRoutes);

// Routes - Stock Card Report
const stockCardReportRoutes = require('./modules/report/stock_card_report.routes');
app.use('/api/report', stockCardReportRoutes);

// Route - Stock Summary Report
const stockSummaryReportRoutes = require('./modules/report/stock_summary_report.routes');
app.use('/api/report', stockSummaryReportRoutes);

// Route - AP Aging Report
const apAgingRoutes = require('./modules/report/ap_aging_report.routes');
app.use('/api/report', apAgingRoutes);

// Route - AR Aging Report
const arAgingRoutes = require('./modules/report/ar_aging_report.routes');
app.use('/api/report', arAgingRoutes);

// Route - Stock Mutation List
const stockMutationRoutes = require('./modules/inventory/stock_mutation.routes');
app.use('/api/inventory/stock-mutation', stockMutationRoutes);

// Route - Laba Rugi
const reportRoutes = require('./modules/report/report.routes');
app.use('/api/report', reportRoutes);



app.get('/', (req, res) => {
  res.send('TokoKU API running');
});

app.get('/api/me', authMiddleware, (req, res) => {
  res.json({
    message: 'Token valid',
    user: req.user
  });
});

app.get(
  '/api/master-item-test',
  auth,
  permit('master_item'),
  (req, res) => {
    res.json({ message: 'Bisa akses master item' });
  }
);

app.get('/api/inventory/cek-stok/:item/:gudang', async (req, res) => {
  const stockService = require('./modules/inventory/stock.service');
  const stok = await stockService.getStock(
    req.params.item,
    req.params.gudang
  );
  res.json({ stok });
});



module.exports = app;
