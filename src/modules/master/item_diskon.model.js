const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const ItemDiskon = sequelize.define('item_diskons', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  diskon1: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0
  },
  diskon2: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0
  },
  diskon3: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0
  }
}, {
  timestamps: false
});

module.exports = ItemDiskon;
