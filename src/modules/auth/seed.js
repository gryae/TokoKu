const Role = require('./role.model');
const Permission = require('./permission.model');
const RolePermission = require('./role_permission.model');

module.exports = async () => {
  // ROLES
  const [owner] = await Role.findOrCreate({ where: { name: 'owner' } });
  const [admin] = await Role.findOrCreate({ where: { name: 'admin' } });
  const [kasir] = await Role.findOrCreate({ where: { name: 'kasir' } });

  // PERMISSIONS
  const permissions = [
    { code: 'master_item', description: 'Kelola master item' },
    { code: 'master_user', description: 'Kelola user' },
    { code: 'penjualan', description: 'Transaksi penjualan' },
    { code: 'pembelian', description: 'Transaksi pembelian' },
    { code: 'laporan', description: 'Lihat laporan' },
    { code: 'inventory', description: 'Kelola inventory' }
  ];

  for (const p of permissions) {
    await Permission.findOrCreate({ where: { code: p.code }, defaults: p });
  }

  const allPerms = await Permission.findAll();

  // OWNER → ALL PERMISSION
  await owner.setPermissions(allPerms);

  // ADMIN → SEMUA KECUALI MASTER USER
  const adminPerms = allPerms.filter(p => p.code !== 'master_user');
  await admin.setPermissions(adminPerms);

  // KASIR → PENJUALAN SAJA
  const kasirPerms = allPerms.filter(p =>
    ['penjualan'].includes(p.code)
  );
  await kasir.setPermissions(kasirPerms);

  console.log('Seed role & permission OK');
};
