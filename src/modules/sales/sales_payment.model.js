const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const SalesPayment = sequelize.define('sales_payments', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  sales_id: { type: DataTypes.INTEGER, allowNull: false },
  jumlah: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  metode: { type: DataTypes.STRING }, // CASH, QRIS, TRANSFER
  keterangan: { type: DataTypes.STRING }
}, { timestamps: false });

module.exports = SalesPayment;
