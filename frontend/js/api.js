// One small helper keeps API requests and error messages consistent.
window.CarePoint = {
  async request(path, options = {}) {
    const response = await fetch(`/api${path}`, {
      credentials: 'same-origin',
      ...options,
      headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'The request could not be completed.');
    return result;
  },
  send(path, method, data) {
    return this.request(path, { method, body: JSON.stringify(data) });
  },
  async requireAdmin() {
    try {
      return (await this.request('/auth/session')).admin;
    } catch {
      window.location.replace('login.html');
      return null;
    }
  },
  async logout() {
    await this.send('/auth/logout', 'POST', {});
    window.location.replace('login.html');
  },
  showMessage(element, message, isError = false) {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle('is-error', isError);
  },
};
