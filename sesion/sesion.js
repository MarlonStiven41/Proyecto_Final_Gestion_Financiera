// script.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const user = document.getElementById('username');
  const pass = document.getElementById('password');
  const toggle = document.getElementById('togglePass');
  const userError = document.getElementById('userError');
  const passError = document.getElementById('passError');
  const serverError = document.getElementById('serverError');
  const strengthBar = document.getElementById('passStrength');

  // Toggle password visibility
  toggle.addEventListener('click', () => {
    const type = pass.type === 'password' ? 'text' : 'password';
    pass.type = type;
    toggle.textContent = type === 'password' ? '👁️' : '🙈';
    toggle.setAttribute('aria-pressed', type === 'text');
  });

  // Simple password strength indicator
  pass.addEventListener('input', () => {
    const val = pass.value;
    const score = passwordScore(val);
    updateStrength(score);
  });

  function passwordScore(s) {
    let score = 0;
    if (!s) return 0;
    if (s.length >= 8) score += 1;
    if (/[A-Z]/.test(s)) score += 1;
    if (/[0-9]/.test(s)) score += 1;
    if (/[^A-Za-z0-9]/.test(s)) score += 1;
    return score; // 0..4
  }

  function updateStrength(score) {
    strengthBar.innerHTML = '<i></i>';
    const inner = strengthBar.querySelector('i');
    const pct = (score / 4) * 100;
    inner.style.width = pct + '%';
    // color handled by CSS gradient; you can change color based on score if desired
  }

// Dentro de DOMContentLoaded: reemplaza el listener submit existente por esto
form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const username = user.value.trim();
  const password = pass.value;

  let valid = true;
  if (username.length < 3) {
    userError.textContent = 'El usuario debe tener al menos 3 caracteres.';
    valid = false;
  }
  if (password.length < 8) {
    passError.textContent = 'La contraseña debe tener al menos 8 caracteres.';
    valid = false;
  }

  if (!valid) return;

  // Redirigir al inicio (puedes usar '/inicio.html' o la ruta que tengas)
  // Opcional: pasar el usuario por query string
  const url = '../estadoDeResultado/resultado.html?user=' + encodeURIComponent(username);
  window.location.href = url;
});

  // Demo login button
  document.getElementById('demoLogin').addEventListener('click', () => {
    user.value = 'admin';
    pass.value = 'Admin123.';
    pass.dispatchEvent(new Event('input'));
    form.requestSubmit();
  });

  function clearErrors() {
    userError.textContent = '';
    passError.textContent = '';
    serverError.textContent = '';
  }

  function fakeNetworkDelay(ms) {
    return new Promise(res => setTimeout(res, ms));
  }
});
