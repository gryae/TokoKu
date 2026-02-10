let sales = [];
let customers = [];

/* =========================
   INIT
========================= */
async function initPenjualan() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('from').value = today;
  document.getElementById('to').value = today;

  await loadCustomers();
  await loadPenjualan();
}

/* =========================
   LOAD MASTER CUSTOMER
========================= */
async function loadCustomers() {
  const res = await fetch(`${API_URL}/sales/customer`, {
    headers: authHeader()
  });
  customers = await res.json();
}

/* =========================
   LOAD PENJUALAN
========================= */
async function loadPenjualan() {
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;

  const res = await fetch(
    `${API_URL}/sales?from=${from}&to=${to}`,
    { headers: authHeader() }
  );

  sales = await res.json();
  renderTable();
}

/* =========================
   RENDER TABLE
========================= */
function renderTable() {
  const tbody = document.getElementById('salesTable');
  tbody.innerHTML = '';

  let totalAll = 0;

  sales.forEach(s => {
    const total = Number(s.total) || 0;
    totalAll += total;

    const cust = customers.find(c => c.id === s.customer_id);
    const customerName = cust ? cust.nama : '-';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${s.tanggal.slice(0,10)}</td>
      <td>${s.invoice_no}</td>
      <td>${customerName}</td>
      <td>${total}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('grandTotal').innerText = totalAll;
}
