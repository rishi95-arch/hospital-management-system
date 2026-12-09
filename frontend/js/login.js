const passwordField = document.querySelector('#password');
const passwordToggle = document.querySelector('#password-toggle');
const loginForm = document.querySelector('#admin-login-form');
const loginStatus = document.querySelector('#login-status');

if (passwordField && passwordToggle) {
  passwordToggle.addEventListener('click', () => {
    const showPassword = passwordField.type === 'password';
    passwordField.type = showPassword ? 'text' : 'password';
    passwordToggle.textContent = showPassword ? 'Hide' : 'Show';
    passwordToggle.setAttribute('aria-pressed', String(showPassword));
    passwordToggle.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
  });
}

if (loginForm && loginStatus) {
  window.CarePoint.request('/auth/session').then(() => {
    window.location.replace('dashboard.html');
  }).catch(() => {});

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    loginStatus.textContent = 'Checking your account…';
    loginStatus.classList.remove('status-notice', 'is-error');
    const button = loginForm.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      await window.CarePoint.send('/auth/login', 'POST', {
        username: document.querySelector('#username').value,
        password: passwordField.value,
      });
      window.location.assign('dashboard.html');
    } catch (error) {
      loginStatus.textContent = error.message;
      loginStatus.classList.add('is-error');
    } finally {
      button.disabled = false;
    }
  });
}
