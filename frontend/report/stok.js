let items = [];
let gudangs = [];
let mutations = [];

/* =========================
   INIT
========================= */
async function initStok() {
  await loadItems();
  await loadGudang();
  await loadStokAkhir();
}

/* =========================
   LOAD MASTER
========================= */
async function loadItems() {
  const res = await fetch(`${API_URL}/master/item`, {
    headers: authHeader()
  });
  items = await res.json();

  const sel = document.getElementById('item_id');
  sel.innerHTML = '';
  items.forEach(i => {
    const o = document.createElement('option');
    o.value = i.id;
    o.textContent = `${i.kode} - ${i.nama}`;
    sel.appendChild(o);
  });
}

async function loadGudang() {
  const res = await fetch(`${API_URL}/master/gudang`, {
    headers: authHeader()
  });
  gudangs = await res.json();

  const sel = document.getElementById('gudang_id');
  sel.innerHTML = '';
  gudangs.forEach(g => {
    const o = document.createElement('option');
    o.value = g.id;
    o.textContent = g.nama;
    sel.appendChild(o);
  });
}

/* =========================
   STOK AKHIR
========================= */
async function loadStokAkhir() {
  const res = await fetch(`${API_URL}/inventory/stock-mutation/stok-akhir`, {
    headers: authHeader()
  });

  const data = await res.json();
  const tbody = document.getElementById('stokTable');
  tbody.innerHTML = '';

  data.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.gudang?.nama || '-'}</td>
      <td>${r.item?.kode || '-'}</td>
      <td>${r.item?.nama || '-'}</td>
      <td>${r.stok}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* =========================
   KARTU STOK
========================= */
async function loadKartuStok() {
  const item_id = document.getElementById('item_id').value;
  const gudang_id = document.getElementById('gudang_id').value;

  const res = await fetch(
    `${API_URL}/inventory/stock-mutation?item_id=${item_id}&gudang_id=${gudang_id}`,
    { headers: authHeader() }
  );

  mutations = await res.json();
  renderKartuStok();
}

function renderKartuStok() {
  const tbody = document.getElementById('kartuTable');
  tbody.innerHTML = '';

  let saldo = 0;

  mutations.forEach(m => {
    saldo += (m.qty_in || 0) - (m.qty_out || 0);

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.tanggal.slice(0,10)}</td>
      <td>${m.ref_type}</td>
      <td>${m.qty_in || 0}</td>
      <td>${m.qty_out || 0}</td>
      <td>${saldo}</td>
      <td>${m.keterangan || ''}</td>
    `;
    tbody.appendChild(tr);
  });
}
