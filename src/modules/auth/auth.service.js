const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('./user.model');

exports.login = async (username, password) => {
  const user = await User.findOne({ where: { username } });
  if (!user) throw new Error('User tidak ditemukan');

  if (!user.is_active) throw new Error('User tidak aktif');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Password salah');

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role_id: user.role_id
    },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

   return {
    token,
    user: {
      id: user.id,
      username: user.username,
      role_id: user.role_id
    }
  };
};
const Role = require('./role.model');

exports.register = async (data) => {
  const exist = await User.findOne({ where: { username: data.username } });
  if (exist) throw new Error('Username sudah digunakan');

  const role = await Role.findOne({
    where: { name: data.role || 'owner' }
  });

  if (!role) throw new Error('Role tidak valid');

  const hash = await bcrypt.hash(data.password, 10);

  return User.create({
    username: data.username,
    password: hash,
    role_id: role.id
  });
}; 
