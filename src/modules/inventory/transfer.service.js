const sequelize = require('../../config/database');
const stockService = require('./stock.service');

exports.transfer = async (data) => {
  const t = await sequelize.transaction();

  try {
    await stockService.mutate({
      item_id: data.item_id,
      gudang_id: data.from_gudang_id,
      qty: data.qty,
      type: 'OUT',
      ref_type: 'TRANSFER_OUT',
      ref_id: data.ref_id,
      keterangan: `Transfer ke gudang ${data.to_gudang_id}`
    });

    await stockService.mutate({
      item_id: data.item_id,
      gudang_id: data.to_gudang_id,
      qty: data.qty,
      type: 'IN',
      ref_type: 'TRANSFER_IN',
      ref_id: data.ref_id,
      keterangan: `Transfer dari gudang ${data.from_gudang_id}`
    });

    await t.commit();
  } catch (err) {
    await t.rollback();
    throw err;
  }
};
