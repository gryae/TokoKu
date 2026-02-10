const stockService = require('./stock.service');

exports.setSaldoAwal = async (data) => {
  return stockService.mutate({
    item_id: data.item_id,
    gudang_id: data.gudang_id,
    qty: data.qty,
    type: 'IN',
    ref_type: 'SALDO_AWAL',
    keterangan: 'Saldo awal'
  });
};
