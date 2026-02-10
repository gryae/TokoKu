const Satuan = require('./satuan.model');

exports.create = async (data) => {
  return Satuan.create(data);
};

exports.findAll = async () => {
  return Satuan.findAll({
    order: [['nama', 'ASC']]
  });
};
