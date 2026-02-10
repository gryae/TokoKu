const Customer = require('./customer.model');

exports.create = (data) => Customer.create(data);
exports.findAll = () => Customer.findAll({ order: [['nama','ASC']] });
