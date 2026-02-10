let suppliers = [];
let gudangs = [];
let items = [];
let details = [];

/* =========================
   INIT
========================= */
async function initPembelian() {
  document.getElementById('tanggal').value =
    new Date().toISOString().split('T')[0];

  await loadSuppliers();
  await loadGudang();
  await loadItems();
}

/* =========================
   LOAD MASTER DATA
========================= */
async function loadSuppliers() {
  const res = await fetch(`${API_URL}/purchase/supplier`, {
    headers: authHeader()
  });
  suppliers = await res.json();

  const sel = document.getElementById('supplier_id');
  sel.innerHTML = '';
  suppliers.forEach(s => {
    const o = document.createElement('option');
    o.value = s.id;
    o.textContent = s.nama;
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

/* =========================
   DETAIL ENGINE
========================= */
function addItem() {
  const item_id = Number(document.getElementById('item_id').value);
  const qty = Number(document.getElementById('qty').value);
  const harga = Number(document.getElementById('harga').value);

  if (!item_id || qty <= 0 || harga <= 0) {
    alert('Item, qty, dan harga wajib diisi');
    return;
  }

  const item = items.find(i => i.id === item_id);
  const found = details.find(d => d.item_id === item_id);

  if (found) {
    found.qty += qty;
  } else {
    details.push({
      item_id,
      gudang_id: Number(document.getElementById('gudang_id').value),
      nama: item.nama,
      qty,
      harga
    });
  }

  document.getElementById('qty').value = '';
  document.getElementById('harga').value = '';

  renderDetail();
}

function renderDetail() {
  const tbody = document.getElementById('detailTable');
  tbody.innerHTML = '';

  let total = 0;

  details.forEach((d, idx) => {
    const subtotal = d.qty * d.harga;
    total += subtotal;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${d.nama}</td>
      <td>${d.qty}</td>
      <td>${d.harga}</td>
      <td>${subtotal}</td>
      <td>
        <button onclick="removeDetail(${idx})">X</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('total').innerText = total;
}

function removeDetail(index) {
  details.splice(index, 1);
  renderDetail();
}

/* =========================
   SUBMIT PEMBELIAN
========================= */
async function submitPembelian() {
  if (!details.length) {
    alert('Detail pembelian kosong');
    return;
  }

  const payload = {
    supplier_id: document.getElementById('supplier_id').value,
    gudang_id: document.getElementById('gudang_id').value,
    invoice_no: document.getElementById('no_nota').value,
    tanggal: document.getElementById('tanggal').value,
    keterangan: document.getElementById('keterangan').value,
    items: details.map(d => ({
      item_id: d.item_id,
      gudang_id: d.gudang_id,
      qty: d.qty,
      harga: d.harga
    }))
  };

  const msg = document.getElementById('msg');
  msg.innerText = '';

  const res = await fetch(`${API_URL}/purchase`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Gagal simpan pembelian';
    return;
  }

  msg.innerText = 'Pembelian berhasil disimpan';

  // reset form
  details = [];
  renderDetail();
  document.getElementById('no_nota').value = '';
  document.getElementById('keterangan').value = '';
}
