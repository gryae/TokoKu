const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const ItemSatuan = sequelize.define('item_satuans', {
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
  konversi: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
}, {
  timestamps: false
});

module.exports = ItemSatuan;
