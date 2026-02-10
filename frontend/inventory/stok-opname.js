async function initOpname() {
  await loadGudang();
  await loadItems();
  document.getElementById('tanggal').value =
    new Date().toISOString().split('T')[0];
  await loadStok();
  await loadRiwayatOpname();
}

async function loadGudang() {
  const res = await fetch(`${API_URL}/master/gudang`, { headers: authHeader() });
  const data = await res.json();
  const sel = document.getElementById('gudang_id');
  sel.innerHTML = '';
  data.forEach(g => {
    const o = document.createElement('option');
    o.value = g.id; o.textContent = g.nama;
    sel.appendChild(o);
  });
}

async function loadItems() {
  const res = await fetch(`${API_URL}/master/item`, { headers: authHeader() });
  const data = await res.json();
  const sel = document.getElementById('item_id');
  sel.innerHTML = '';
  data.forEach(i => {
    const o = document.createElement('option');
    o.value = i.id; o.textContent = `${i.kode} - ${i.nama}`;
    sel.appendChild(o);
  });
}

async function loadStok() {
  const gudang_id = document.getElementById('gudang_id').value;
  const item_id = document.getElementById('item_id').value;
  if (!gudang_id || !item_id) return;

  // sesuaikan endpoint stok jika beda
  const res = await fetch(
    `${API_URL}/inventory/cek-stok/${item_id}/${gudang_id}`,
    { headers: authHeader() }
  );
  const data = await res.json();

  document.getElementById('stok_sistem').value = data.stok ?? 0;
  hitungSelisih();
}

function hitungSelisih() {
  const sistem = Number(document.getElementById('stok_sistem').value || 0);
  const fisik = Number(document.getElementById('stok_fisik').value || 0);
  document.getElementById('selisih').value = fisik - sistem;
}

async function submitOpname() {
  const payload = {
    item_id: document.getElementById('item_id').value,
    gudang_id: document.getElementById('gudang_id').value,
    qty_fisik: Number(document.getElementById('stok_fisik').value),
    tanggal: document.getElementById('tanggal').value,
    keterangan: document.getElementById('keterangan').value
  };

  const msg = document.getElementById('msg');
  msg.innerText = '';

  const selisih = Number(document.getElementById('selisih').value);

  const confirmMsg =
    selisih === 0
      ? 'Stok fisik sama dengan sistem.\nTetap simpan opname?'
      : `Selisih stok: ${selisih}\nLanjutkan opname?`;

  if (!confirm(confirmMsg)) return;

  const res = await fetch(`${API_URL}/inventory/opname`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Opname gagal';
    return;
  }

  msg.innerText = 'Opname berhasil disimpan';

  // reset ringan
  document.getElementById('stok_fisik').value = '';
  document.getElementById('keterangan').value = '';

  await loadStok();
  await loadRiwayatOpname();
}


async function loadRiwayatOpname() {
  const res = await fetch(
    `${API_URL}/inventory/stock-mutation`,
    { headers: authHeader() }
  );

  const data = await res.json();
  console.log(data);
  const tbody = document.getElementById('opnameTable');
  tbody.innerHTML = '';

  data
    .filter(m => m.ref_type === 'STOCK_OPNAME')
    .forEach(m => {
      const selisih = (m.qty_in || 0) - (m.qty_out || 0);

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${m.tanggal.slice(0, 19)}</td>
        <td>${m.item?.nama || '-'}</td>
        <td>${m.gudang?.nama || '-'}</td>
        <td>${selisih}</td>
        <td>${m.keterangan || ''}</td>
      `;
      tbody.appendChild(tr);
    });
}

