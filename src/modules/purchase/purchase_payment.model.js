const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const PurchasePayment = sequelize.define('purchase_payments', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  purchase_id: { type: DataTypes.INTEGER, allowNull: false },
  tanggal: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  jumlah: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  metode: { type: DataTypes.STRING }, // CASH, TRANSFER, GIRO
  keterangan: { type: DataTypes.STRING }
}, { timestamps: false });

module.exports = PurchasePayment;
