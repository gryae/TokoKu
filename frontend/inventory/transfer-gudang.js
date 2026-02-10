        async function initForm() {
        await loadItems();
        await loadGudang();
        await loadRiwayatTransfer();
        document.getElementById('tanggal').value =
            new Date().toISOString().split('T')[0];
        }

        async function loadItems() {
        const res = await fetch(`${API_URL}/master/item`, { headers: authHeader() });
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
        const res = await fetch(`${API_URL}/master/gudang`, { headers: authHeader() });
        const data = await res.json();

        const from = document.getElementById('from_gudang_id');
        const to = document.getElementById('to_gudang_id');
        from.innerHTML = '';
        to.innerHTML = '';

        data.forEach(g => {
            const o1 = document.createElement('option');
            o1.value = g.id; o1.textContent = g.nama;
            from.appendChild(o1);

            const o2 = document.createElement('option');
            o2.value = g.id; o2.textContent = g.nama;
            to.appendChild(o2);
        });
        }

        async function submitTransfer() {
        const from = document.getElementById('from_gudang_id').value;
        const to = document.getElementById('to_gudang_id').value;
        const msg = document.getElementById('msg');

        msg.innerText = '';
        if (from === to) {
            msg.innerText = 'Gudang asal & tujuan tidak boleh sama';
            return;
        }

        const payload = {
            item_id: document.getElementById('item_id').value,
            from_gudang_id: from,
            to_gudang_id: to,
            qty: document.getElementById('qty').value,
            tanggal: document.getElementById('tanggal').value
        };

        const res = await fetch(`${API_URL}/inventory/transfer`, {
            method: 'POST',
            headers: authHeader(),
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (!res.ok) {
            msg.innerText = data.error || 'Transfer gagal';
            return;
        }

        msg.innerText = 'Transfer berhasil';
        document.getElementById('qty').value = '';
        loadRiwayatTransfer();
        }

async function loadRiwayatTransfer() {
  const res = await fetch(
    `${API_URL}/inventory/stock-mutation`,
    { headers: authHeader() }
  );

  const data = await res.json();
  const tbody = document.getElementById('transferTable');
  tbody.innerHTML = '';

  // filter transfer saja
  const transfers = data.filter(m =>
    m.ref_type === 'TRANSFER_OUT' || m.ref_type === 'TRANSFER_IN'
  );

  // sort by tanggal + id (penting!)
  transfers.sort((a, b) => {
    if (a.tanggal === b.tanggal) return a.id - b.id;
    return a.tanggal.localeCompare(b.tanggal);
  });

  for (let i = 0; i < transfers.length - 1; i++) {
    const out = transfers[i];
    const inn = transfers[i + 1];

    // valid pair = OUT lalu IN, item & qty sama
    if (
      out.ref_type === 'TRANSFER_OUT' &&
      inn.ref_type === 'TRANSFER_IN' &&
      out.item_id === inn.item_id &&
      out.qty_out === inn.qty_in &&
      out.tanggal.slice(0, 19) === inn.tanggal.slice(0, 19)
    ) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${out.tanggal.slice(0, 19)}</td>
        <td>${out.item?.nama || '-'}</td>
        <td>${out.gudang?.nama || '-'}</td>
        <td>${inn.gudang?.nama || '-'}</td>
        <td>${out.qty_out}</td>
        <td>Transfer Gudang</td>
      `;
      tbody.appendChild(tr);

      i++; // 🔥 SKIP NEXT karena sudah dipakai
    }
  }
}






