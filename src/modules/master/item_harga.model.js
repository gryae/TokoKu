const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const ItemHarga = sequelize.define('item_hargas', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  satuan_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  qty_min: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  level_pelanggan: {
    type: DataTypes.STRING, // umum, grosir, member
    defaultValue: 'umum'
  },
  harga: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  }
}, {
  timestamps: false
});

module.exports = ItemHarga;
