const dashboardDate = document.querySelector('#dashboard-date');
const sidebar = document.querySelector('#dashboard-sidebar');
const sidebarToggle = document.querySelector('#sidebar-toggle');
const sidebarScrim = document.querySelector('#sidebar-scrim');

if (dashboardDate) {
  dashboardDate.textContent = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  }).format(new Date());
}

function setSidebarOpen(isOpen) {
  if (!sidebar || !sidebarToggle || !sidebarScrim) return;
  sidebar.classList.toggle('is-open', isOpen);
  sidebarScrim.classList.toggle('is-visible', isOpen);
  sidebarToggle.setAttribute('aria-expanded', String(isOpen));
  sidebarToggle.setAttribute('aria-label', isOpen ? 'Close dashboard navigation' : 'Open dashboard navigation');
}

sidebarToggle?.addEventListener('click', () => {
  setSidebarOpen(sidebarToggle.getAttribute('aria-expanded') !== 'true');
});
sidebarScrim?.addEventListener('click', () => setSidebarOpen(false));
sidebar?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setSidebarOpen(false)));

document.querySelector('.sidebar-logout')?.addEventListener('click', async (event) => {
  event.preventDefault();
  try { await window.CarePoint.logout(); }
  catch { window.location.assign('login.html'); }
});

async function loadAdmin() {
  const admin = await window.CarePoint.requireAdmin();
  if (!admin) return null;
  const avatar = document.querySelector('#admin-avatar');
  if (avatar) {
    avatar.textContent = admin.displayName.slice(0, 1).toUpperCase();
    avatar.setAttribute('aria-label', admin.displayName);
  }
  const title = document.querySelector('#dashboard-main h1');
  if (title) title.firstChild.textContent = `Good day, ${admin.displayName} `;
  return admin;
}

function dateLabel(value) {
  const [year, month, day] = String(value).slice(0, 10).split('-').map(Number);
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' })
    .format(new Date(year, month - 1, day));
}

async function loadDashboard() {
  if (!document.querySelector('#dashboard-main')) return;
  if (!await loadAdmin()) return;
  const message = document.querySelector('#dashboard-message');
  try {
    const data = await window.CarePoint.request('/dashboard');
    document.querySelector('#total-patients').textContent = data.counts.patients;
    document.querySelector('#total-doctors').textContent = data.counts.doctors;
    document.querySelector('#total-appointments').textContent = data.counts.appointments;
    const body = document.querySelector('#dashboard-appointment-body');
    body.replaceChildren();
    data.upcoming.forEach((item) => {
      const row = document.createElement('tr');
      [item.patientName, item.doctorName, `${dateLabel(item.date)} · ${String(item.time).slice(0, 5)}`, item.status]
        .forEach((value) => {
          const cell = document.createElement('td');
          cell.textContent = value;
          row.append(cell);
        });
      body.append(row);
    });
    document.querySelector('#dashboard-empty-state').hidden = data.upcoming.length > 0;
  } catch (error) {
    window.CarePoint.showMessage(message, error.message, true);
    message.hidden = false;
  }
}

loadDashboard();
