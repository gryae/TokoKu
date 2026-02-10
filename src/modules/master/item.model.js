const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Item = sequelize.define('items', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  kode: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tipe: {
    type: DataTypes.ENUM(
      'barang',
      'jasa',
      'rakitan',
      'non_inventory'
    ),
    allowNull: false
  },
  satuan_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  image: {
  type: DataTypes.STRING // simpan path file
},

}, {
  timestamps: true
});

module.exports = Item;
