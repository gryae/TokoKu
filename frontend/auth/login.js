async function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorEl = document.getElementById('error');

  errorEl.innerText = '';

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      errorEl.innerText = data.error || 'Login gagal';
      return;
    }

    localStorage.setItem('token', data.token);
    window.location.href = 'dashboard.html';

  } catch (err) {
    errorEl.innerText = 'Server tidak bisa diakses';
  }
}
