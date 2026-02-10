async function loadCustomer() {
  const res = await fetch(`${API_URL}/sales/customer`, {
    headers: authHeader()
  });

  const data = await res.json();
  const tbody = document.getElementById('customerTable');
  tbody.innerHTML = '';

  data.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.kode}</td>
      <td>${c.nama}</td>
    `;
    tbody.appendChild(tr);
  });
}

async function createCustomer() {
  const kode = document.getElementById('kode').value;
  const nama = document.getElementById('nama').value;
  const msg = document.getElementById('msg');

  msg.innerText = '';

  const res = await fetch(`${API_URL}/sales/customer`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ kode, nama })
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Gagal simpan';
    return;
  }

  msg.innerText = 'Customer berhasil ditambahkan';
  document.getElementById('kode').value = '';
  document.getElementById('nama').value = '';

  loadCustomer();
}
