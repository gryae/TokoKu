const Supplier = require('./supplier.model');

exports.create = (data) => Supplier.create(data);
exports.findAll = () => Supplier.findAll({ order: [['nama','ASC']] });
