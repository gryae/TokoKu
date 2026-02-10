const sequelize = require('../../config/database');

const RolePermission = sequelize.define('role_permissions', {}, {
  timestamps: false
});

module.exports = RolePermission;
