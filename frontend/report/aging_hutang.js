let purchases = [];
let suppliers = [];

/* =========================
   INIT
========================= */
async function initAging() {
  await loadSuppliers();
  await loadPurchases();
  renderAging();
}

/* =========================
   LOAD DATA
========================= */
async function loadSuppliers() {
  const res = await fetch(`${API_URL}/purchase/supplier`, {
    headers: authHeader()
  });
  suppliers = await res.json();
}

async function loadPurchases() {
  const res = await fetch(`${API_URL}/purchase`, {
    headers: authHeader()
  });
  purchases = await res.json();
}

/* =========================
   HELPER
========================= */
function daysBetween(dateStr) {
  const d1 = new Date(dateStr);
  const d2 = new Date();
  return Math.floor((d2 - d1) / (1000 * 60 * 60 * 24));
}

/* =========================
   RENDER AGING
========================= */
async function renderAging() {
  const tbody = document.getElementById('agingTable');
  tbody.innerHTML = '';

  for (const p of purchases) {
    const total = Number(p.total) || 0;

    // ambil payment history
    const res = await fetch(
      `${API_URL}/purchase/payment/${p.id}`,
      { headers: authHeader() }
    );
    const payments = await res.json();

    const paid = payments.reduce(
      (sum, x) => sum + Number(x.jumlah),
      0
    );

    const remain = total - paid;
    if (remain <= 0) continue; // skip yang lunas

    const sup = suppliers.find(s => s.id === p.supplier_id);
    const supplierName = sup ? sup.nama : `ID ${p.supplier_id}`;

    const age = daysBetween(p.tanggal);

    let a0 = 0, a30 = 0, a60 = 0;

    if (age <= 30) a0 = remain;
    else if (age <= 60) a30 = remain;
    else a60 = remain;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${supplierName}</td>
      <td>${p.invoice_no}</td>
      <td>${p.tanggal.slice(0,10)}</td>
      <td>${total}</td>
      <td>${paid}</td>
      <td>${remain}</td>
      <td>${a0}</td>
      <td>${a30}</td>
      <td>${a60}</td>
    `;
    tbody.appendChild(tr);
  }
}
