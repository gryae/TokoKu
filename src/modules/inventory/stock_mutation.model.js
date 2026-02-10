const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const StockMutation = sequelize.define('stock_mutations', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  tanggal: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  gudang_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  qty_in: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0
  },
  qty_out: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0
  },
  ref_type: {
    type: DataTypes.STRING // SALDO_AWAL, PEMBELIAN, PENJUALAN, OPNAME, TRANSFER
  },
  ref_id: {
    type: DataTypes.INTEGER
  },
  keterangan: {
    type: DataTypes.STRING
  }
}, {
  timestamps: false
});

module.exports = StockMutation;
