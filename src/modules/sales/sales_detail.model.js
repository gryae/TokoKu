const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const SalesDetail = sequelize.define('sales_details', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  sales_id: { type: DataTypes.INTEGER, allowNull: false },
  item_id: { type: DataTypes.INTEGER, allowNull: false },
  gudang_id: { type: DataTypes.INTEGER, allowNull: false },
  satuan_id: { type: DataTypes.INTEGER, allowNull: false },
  qty: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  harga: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  subtotal: { type: DataTypes.DECIMAL(15,2), allowNull: false }
}, { timestamps: false });

module.exports = SalesDetail;
