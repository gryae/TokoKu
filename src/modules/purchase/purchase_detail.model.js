const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const PurchaseDetail = sequelize.define('purchase_details', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  purchase_id: { type: DataTypes.INTEGER, allowNull: false },
  item_id: { type: DataTypes.INTEGER, allowNull: false },
  gudang_id: { type: DataTypes.INTEGER, allowNull: false },
  qty: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  harga: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  subtotal: { type: DataTypes.DECIMAL(15,2), allowNull: false }
}, { timestamps: false });

module.exports = PurchaseDetail;
