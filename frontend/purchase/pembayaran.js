let purchases = [];
let selected = null;
let suppliers = [];
let payments = [];

/* =========================
   INIT
========================= */
async function initPembayaran() {
  document.getElementById('tanggal').value =
    new Date().toISOString().split('T')[0];

  await loadSuppliers();
  await loadPurchases();
}

/* =========================
   LOAD SUPPLIERS
========================= */
async function loadSuppliers() {
  const res = await fetch(`${API_URL}/purchase/supplier`, {
    headers: authHeader()
  });
  suppliers = await res.json();
}

/* =========================
   LOAD PEMBELIAN
========================= */
async function loadPurchases() {
  const res = await fetch(`${API_URL}/purchase`, {
    headers: authHeader()
  });

  purchases = await res.json();

  const sel = document.getElementById('purchase_id');
  sel.innerHTML = '<option value="">-- pilih invoice --</option>';

  purchases.forEach(p => {
    const o = document.createElement('option');
    o.value = p.id;
    o.textContent = p.invoice_no;
    sel.appendChild(o);
  });
}

/* =========================
   LOAD DETAIL PEMBELIAN
========================= */
async function loadDetail() {
  const id = document.getElementById('purchase_id').value;
  if (!id) return;

  selected = purchases.find(p => p.id == id);
  if (!selected) return;

  const total = Number(selected.total) || 0;

  const sup = suppliers.find(s => s.id === selected.supplier_id);
  document.getElementById('supplier').innerText =
    sup ? sup.nama : `ID ${selected.supplier_id}`;

  document.getElementById('total').innerText = total;

  // 🔥 ambil payment history
  await loadPayments(id);

  const totalPaid = payments.reduce(
    (sum, p) => sum + Number(p.jumlah),
    0
  );

  document.getElementById('paid').innerText = totalPaid;

  const remain = total - totalPaid;
  document.getElementById('remain').innerText = remain;

  document.getElementById('amount').value = remain;
}

/* =========================
   LOAD PAYMENT HISTORY
========================= */
async function loadPayments(purchase_id) {
  const res = await fetch(
    `${API_URL}/purchase/payment/${purchase_id}`,
    { headers: authHeader() }
  );

  payments = await res.json();
  renderPaymentHistory();
}

/* =========================
   RENDER PAYMENT HISTORY
========================= */
function renderPaymentHistory() {
  const tbody = document.getElementById('paymentTable');
  tbody.innerHTML = '';

  payments.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.tanggal?.slice(0,10)}</td>
      <td>${p.method}</td>
      <td>${p.jumlah}</td>
      <td>${p.keterangan || ''}</td>
    `;
    tbody.appendChild(tr);
  });
}

/* =========================
   SUBMIT PAYMENT
========================= */
async function submitPayment() {
  if (!selected) {
    alert('Pilih pembelian terlebih dahulu');
    return;
  }

  const amount = Number(document.getElementById('amount').value);
  if (amount <= 0) {
    alert('Jumlah bayar tidak valid');
    return;
  } 

  const payload = {
    purchase_id: selected.id,
    tanggal: document.getElementById('tanggal').value,
    jumlah: amount,
    metode: document.getElementById('method').value,
    keterangan: document.getElementById('keterangan').value
  };

  const msg = document.getElementById('msg');
  msg.innerText = '';

  const res = await fetch(`${API_URL}/purchase/payment`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (!res.ok) {
    msg.innerText = data.error || 'Pembayaran gagal';
    return;
  }

  msg.innerText = 'Pembayaran berhasil';

  await loadDetail(); // 🔥 refresh detail + history
}
