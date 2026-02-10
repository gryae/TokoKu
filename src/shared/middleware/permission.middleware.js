const Role = require('../../modules/auth/role.model');
const Permission = require('../../modules/auth/permission.model');

module.exports = (permissionCode) => {
  return async (req, res, next) => {
    const role = await Role.findByPk(req.user.role_id, {
      include: Permission
    });

    const hasPermission = role.permissions.some(
      p => p.code === permissionCode
    );

    if (!hasPermission) {
      return res.status(403).json({
        error: 'Akses ditolak'
      });
    }

    next();
  };
};
