function initLabaRugi() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('from').value = today;
  document.getElementById('to').value = today;
}

async function loadLabaRugi() {
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;

  const res = await fetch(
    `${API_URL}/report/laba-rugi?from=${from}&to=${to}`,
    { headers: authHeader() }
  );

  const data = await res.json();

  document.getElementById('penjualan').innerText = data.penjualan;
  document.getElementById('hpp').innerText = data.hpp;
  document.getElementById('biaya').innerText = data.biaya;
  document.getElementById('laba').innerText = data.laba_bersih;
}
