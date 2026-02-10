const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Role = sequelize.define('roles', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    unique: true
  }
}, {
  timestamps: false
});

module.exports = Role;
