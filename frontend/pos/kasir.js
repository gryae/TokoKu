let items = [];
let cart = [];
let customerLevel = 'umum'; // default kasir

/* =========================
   INIT
========================= */
async function initPOS() {
  await loadItems();
  renderItems();
}

/* =========================
   LOAD MASTER ITEM
========================= */
async function loadItems() {
  const res = await fetch(`${API_URL}/master/item`, {
    headers: authHeader()
  });
  items = await res.json();

// 🔥 inject satuan default (ambil pertama)
items.forEach(i => {
  if (i.item_satuans && i.item_satuans.length) {
    i.default_satuan_id = i.item_satuans[0].satuan_id;
  }
});

}

/* =========================
   RENDER ITEM LIST
========================= */
function renderItems(list = items) {
  const div = document.getElementById('itemList');
  div.innerHTML = '';

  list.forEach(i => {
    const d = document.createElement('div');
    d.style.border = '1px solid #ccc';
    d.style.padding = '8px';
    d.style.marginBottom = '5px';
    d.style.cursor = 'pointer';

    d.innerHTML = `
      <strong>${i.kode}</strong><br>
      ${i.nama}
    `;

    d.onclick = () => addToCart(i);
    div.appendChild(d);
  });
}

function filterItems() {
  const q = document.getElementById('search').value.toLowerCase();
  renderItems(
    items.filter(i =>
      i.nama.toLowerCase().includes(q) ||
      i.kode.toLowerCase().includes(q)
    )
  );
}

/* =========================
   GET HARGA (item_hargas)
========================= */
async function getHarga(item_id, qty) {
  const res = await fetch(
    `${API_URL}/master/item-harga/${item_id}`,
    { headers: authHeader() }
  );

  const hargaList = await res.json();
  if (!hargaList.length) return 0;

  const filtered = hargaList
    .filter(h => h.level_pelanggan === customerLevel)
    .sort((a, b) => b.qty_min - a.qty_min);

  if (!filtered.length) return 0;

  const hargaObj = filtered.find(h => qty >= h.qty_min);
  return hargaObj
    ? Number(hargaObj.harga)
    : Number(filtered[filtered.length - 1].harga);
}

/* =========================
   CART ENGINE
========================= */
async function addToCart(item) {
  const found = cart.find(c => c.id === item.id);

  if (found) {
    found.qty += 1;
    found.harga = await getHarga(found.id, found.qty);
  } else {
    const harga = await getHarga(item.id, 1);

cart.push({
  id: item.id,
  nama: item.nama,
  satuan_id: item.default_satuan_id,
  qty: 1,
  harga
});

  }

  renderCart();
}

async function updateQty(index, qty) {
  qty = Number(qty);

  if (qty <= 0) {
    removeFromCart(index);
    return;
  }

  cart[index].qty = qty;
  cart[index].harga = await getHarga(cart[index].id, qty);
  renderCart();
}

function renderCart() {
  const tbody = document.getElementById('cartTable');
  tbody.innerHTML = '';

  let total = 0;

  cart.forEach((c, idx) => {
    const subtotal = c.qty * c.harga;
    total += subtotal;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.nama}</td>
      <td>
        <input
          type="number"
          min="1"
          value="${c.qty}"
          style="width:60px"
          onchange="updateQty(${idx}, this.value)"
        >
      </td>
      <td>${c.harga}</td>
      <td>${subtotal}</td>
      <td>
        <button onclick="removeFromCart(${idx})">X</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('total').innerText = total;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

/* =========================
   SUBMIT SALE (NEXT STEP)
========================= */
async function submitSale() {
  if (!cart.length) {
    alert('Cart kosong');
    return;
  }

  const payload = {
    tanggal: new Date().toISOString().split('T')[0],
    customer_id: null,
    gudang_id: 1, // sementara default
    level_pelanggan: customerLevel,
    items: cart.map(c => ({
      item_id: c.id,
      qty: c.qty,
      harga: c.harga,
      satuan_id: c.satuan_id
    }))
  };

  const res = await fetch(`${API_URL}/sales`, {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.error || 'Gagal simpan penjualan');
    return;
  }

  alert(`Penjualan berhasil\nInvoice ID: ${data.id}`);

  cart = [];
  renderCart();
}

