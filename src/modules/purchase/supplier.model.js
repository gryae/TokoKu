const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Supplier = sequelize.define('suppliers', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  kode: { type: DataTypes.STRING, allowNull: false, unique: true },
  nama: { type: DataTypes.STRING, allowNull: false },
  alamat: { type: DataTypes.STRING },
  telp: { type: DataTypes.STRING },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { timestamps: true });

module.exports = Supplier;
