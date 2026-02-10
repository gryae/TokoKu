async function loadGudang() {
  const res = await fetch(`${API_URL}/master/gudang`, {
    headers: authHeader()
  });

  const data = await res.json();
  const tbody = document.getElementById('gudangTable');
  tbody.innerHTML = '';

  data.forEach(g => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${g.kode}</td>
      <td>${g.nama}</td>
    `;
    tbody.appendChild(tr);
  });
}

async function createGudang() {
  const kode = document.getElementById('kode').value;
  const nama = document.getElementById('nama').value;
  const msg = document.getElementById('msg');

  msg.innerText = '';

  const res = await fetch(`${API_URL}/master/gudang`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ kode, nama })
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Gagal simpan';
    return;
  }

  msg.innerText = 'Gudang berhasil ditambahkan';
  document.getElementById('kode').value = '';
  document.getElementById('nama').value = '';

  loadGudang();
}
