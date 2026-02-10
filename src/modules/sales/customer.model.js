const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Customer = sequelize.define('customers', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  kode: { type: DataTypes.STRING, allowNull: false, unique: true },
  nama: { type: DataTypes.STRING, allowNull: false },
  level: { type: DataTypes.STRING, defaultValue: 'umum' }, // umum, grosir, member
  telp: { type: DataTypes.STRING },
  alamat: { type: DataTypes.STRING },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { timestamps: true });

module.exports = Customer;
