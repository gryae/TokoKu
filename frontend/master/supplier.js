async function loadSupplier() {
  const res = await fetch(`${API_URL}/purchase/supplier`, {
    headers: authHeader()
  });

  const data = await res.json();
  const tbody = document.getElementById('supplierTable');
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

async function createSupplier() {
  const kode = document.getElementById('kode').value;
  const nama = document.getElementById('nama').value;
  const msg = document.getElementById('msg');

  msg.innerText = '';

  const res = await fetch(`${API_URL}/purchase/supplier`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ kode, nama })
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Gagal simpan';
    return;
  }

  msg.innerText = 'Supplier berhasil ditambahkan';
  document.getElementById('kode').value = '';
  document.getElementById('nama').value = '';

  loadSupplier();
}
