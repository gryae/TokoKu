async function loadItems() {
    await loadSatuan();
  const res = await fetch(`${API_URL}/master/item`, {
    headers: authHeader()
  });

  const data = await res.json();
  const tbody = document.getElementById('itemTable');
  tbody.innerHTML = '';

  data.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.kode}</td>
      <td>${item.nama}</td>
    `;
    tbody.appendChild(tr);
  });
}

async function createItem() {
  const kode = document.getElementById('kode').value;
  const nama = document.getElementById('nama').value;
  const tipe = document.getElementById('tipe').value;
  const satuan_id = document.getElementById('satuan_id').value;
  const msg = document.getElementById('msg');

  msg.innerText = '';

  if (!tipe) {
    msg.innerText = 'Tipe item wajib dipilih';
    return;
  }

  if (!satuan_id) {
    msg.innerText = 'Satuan wajib dipilih';
    return;
  }

  const res = await fetch(`${API_URL}/master/item`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({
      kode,
      nama,
      tipe,
      satuan_id
    })
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Gagal simpan';
    return;
  }

  msg.innerText = 'Item berhasil ditambahkan';

  document.getElementById('kode').value = '';
  document.getElementById('nama').value = '';
  document.getElementById('tipe').value = '';
  document.getElementById('satuan_id').value = '';

  loadItems();
}



async function loadSatuan() {
  const res = await fetch(`${API_URL}/master/satuan`, {
    headers: authHeader()
  });

  const data = await res.json();
  const select = document.getElementById('satuan_id');

  select.innerHTML = '<option value="">-- Pilih Satuan --</option>';

  data.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = s.nama;
    select.appendChild(opt);
  });
}

