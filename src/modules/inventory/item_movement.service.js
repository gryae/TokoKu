const stockService = require('./stock.service');

exports.itemMasuk = async (data) => {
  return stockService.mutate({
    item_id: data.item_id,
    gudang_id: data.gudang_id,
    qty: data.qty,
    type: 'IN',
    ref_type: 'ITEM_MASUK',
    keterangan: data.keterangan || 'Item masuk manual'
  });
};

exports.itemKeluar = async (data) => {
  return stockService.mutate({
    item_id: data.item_id,
    gudang_id: data.gudang_id,
    qty: data.qty,
    type: 'OUT',
    ref_type: 'ITEM_KELUAR',
    keterangan: data.keterangan || 'Item keluar manual'
  });
};
