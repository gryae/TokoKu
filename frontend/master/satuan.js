async function loadSatuan() {
  const res = await fetch(`${API_URL}/master/satuan`, {
    headers: authHeader()
  });

  const data = await res.json();
  const tbody = document.getElementById('satuanTable');
  tbody.innerHTML = '';

  data.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${s.kode}</td>
      <td>${s.nama}</td>
    `;
    tbody.appendChild(tr);
  });
}

async function createSatuan() {
  const kode = document.getElementById('kode').value;
  const nama = document.getElementById('nama').value;
  const msg = document.getElementById('msg');

  msg.innerText = '';

  const res = await fetch(`${API_URL}/master/satuan`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ kode, nama })
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Gagal simpan';
    return;
  }

  msg.innerText = 'Satuan berhasil ditambahkan';
  document.getElementById('kode').value = '';
  document.getElementById('nama').value = '';

  loadSatuan();
}
