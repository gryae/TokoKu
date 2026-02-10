const Gudang = require('./gudang.model');

exports.create = async (data) => {
  return Gudang.create(data);
};

exports.findAll = async () => {
  return Gudang.findAll({
    order: [['nama', 'ASC']]
  });
};
