const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const PurchaseHeader = sequelize.define('purchase_headers', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  invoice_no: { type: DataTypes.STRING, allowNull: false, unique: true },
  tanggal: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  supplier_id: { type: DataTypes.INTEGER, allowNull: false },
  total: { type: DataTypes.DECIMAL(15,2), defaultValue: 0 },
  status: { type: DataTypes.STRING, defaultValue: 'OPEN' } // OPEN, PAID
}, { timestamps: true });

module.exports = PurchaseHeader;
