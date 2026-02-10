const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const SalesHeader = sequelize.define('sales_headers', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  invoice_no: { type: DataTypes.STRING, allowNull: false, unique: true },
  tanggal: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  customer_id: { type: DataTypes.INTEGER },
  total: { type: DataTypes.DECIMAL(15,2), defaultValue: 0 },
  status: { type: DataTypes.STRING, defaultValue: 'OPEN' } // PAID / CREDIT
}, { timestamps: true });

module.exports = SalesHeader;
