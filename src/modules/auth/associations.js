const User = require('./user.model');
const Role = require('./role.model');
const Permission = require('./permission.model');
const RolePermission = require('./role_permission.model');

Role.belongsToMany(Permission, {
  through: RolePermission,
  foreignKey: 'role_id'
});

Permission.belongsToMany(Role, {
  through: RolePermission,
  foreignKey: 'permission_id'
});

User.belongsTo(Role, {
  foreignKey: {
    name: 'role_id',
    type: 'INTEGER'
  },
  as: 'role'
});

Role.hasMany(User, {
  foreignKey: 'role_id'
});
