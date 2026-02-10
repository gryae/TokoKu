const stockService = require('./stock.service');

exports.opname = async (data) => {
  const stokSistem = await stockService.getStock(
    data.item_id,
    data.gudang_id
  );

  const selisih = data.qty_fisik - stokSistem;

  let qty = 0;
  let type = 'IN'; // default, tidak berpengaruh kalau qty = 0

  if (selisih > 0) {
    qty = selisih;
    type = 'IN';
  } else if (selisih < 0) {
    qty = Math.abs(selisih);
    type = 'OUT';
  }

  // 🔥 SELALU RECORD
  return stockService.mutate({
    item_id: data.item_id,
    gudang_id: data.gudang_id,
    qty,               // bisa 0
    type,              // IN / OUT (aman)
    ref_type: 'STOCK_OPNAME',
    keterangan:
      selisih === 0
        ? 'Opname stok (tidak ada selisih)'
        : 'Opname stok'
  });
};
