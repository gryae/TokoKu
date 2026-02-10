const API_URL = 'http://localhost:3000/api';

function authHeader() {
  return {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  };
}

function checkAuth() {
  if (!localStorage.getItem('token')) {
    window.location.href = '../index.html';
  }
}

function logout() {
  localStorage.removeItem('token');
  window.location.href = '../index.html';
}
