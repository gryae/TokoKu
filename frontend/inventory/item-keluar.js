async function initForm() {
  await loadItems();
  await loadGudang();
  await loadRiwayatKeluar();

  document.getElementById('tanggal').value =
    new Date().toISOString().split('T')[0];
}

async function loadItems() {
  const res = await fetch(`${API_URL}/master/item`, {
    headers: authHeader()
  });
  const data = await res.json();
  const select = document.getElementById('item_id');
  select.innerHTML = '';
  data.forEach(i => {
    const opt = document.createElement('option');
    opt.value = i.id;
    opt.textContent = `${i.kode} - ${i.nama}`;
    select.appendChild(opt);
  });
}

async function loadGudang() {
  const res = await fetch(`${API_URL}/master/gudang`, {
    headers: authHeader()
  });
  const data = await res.json();
  const select = document.getElementById('gudang_id');
  select.innerHTML = '';
  data.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.id;
    opt.textContent = g.nama;
    select.appendChild(opt);
  });
}

async function loadRiwayatKeluar() {
  const res = await fetch(`${API_URL}/inventory/stock-mutation?type=OUT`, {
    headers: authHeader()
  });
  const data = await res.json();
  const tbody = document.getElementById('keluarTable');
  tbody.innerHTML = '';

  data.forEach(m => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.tanggal}</td>
      <td>${m.item?.nama || '-'}</td>
      <td>${m.gudang?.nama || '-'}</td>
      <td>${m.qty_out}</td>
      <td>${m.keterangan || ''}</td>
    `;
    tbody.appendChild(tr);
  });
}

async function submitKeluar() {
  const payload = {
    item_id: document.getElementById('item_id').value,
    gudang_id: document.getElementById('gudang_id').value,
    qty: document.getElementById('qty').value,
    tanggal: document.getElementById('tanggal').value
  };

  const msg = document.getElementById('msg');
  msg.innerText = '';

  const res = await fetch(`${API_URL}/inventory/item-movement/keluar`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Gagal simpan';
    return;
  }

  msg.innerText = 'Item keluar berhasil disimpan';
  document.getElementById('qty').value = '';

  loadRiwayatKeluar();
}
