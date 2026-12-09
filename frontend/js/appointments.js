const appointmentForm = document.querySelector('#appointment-form');
const patientSelect = document.querySelector('#appointment-patient');
const doctorSelect = document.querySelector('#appointment-doctor');
const appointmentDate = document.querySelector('#appointment-date');
const appointmentSearch = document.querySelector('#appointment-search');
const appointmentStatusFilter = document.querySelector('#appointment-status-filter');
const appointmentTableBody = document.querySelector('#appointment-table-body');
const appointmentCount = document.querySelector('#appointment-count');
const appointmentEmptyState = document.querySelector('#appointment-empty-state');
const appointmentFeedback = document.querySelector('#appointment-feedback');
let appointments = [];

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function fillSelect(select, records, placeholder) {
  select.replaceChildren(new Option(placeholder, '', true, true));
  records.forEach((record) => select.add(new Option(record.name, record.id)));
}

function formatDate(value) {
  const [year, month, day] = String(value).slice(0, 10).split('-').map(Number);
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    .format(new Date(year, month - 1, day));
}

function renderAppointments() {
  const query = appointmentSearch.value.trim().toLocaleLowerCase();
  const matches = appointments.filter((item) =>
    `${item.patientName} ${item.doctorName}`.toLocaleLowerCase().includes(query));
  appointmentTableBody.replaceChildren();
  matches.forEach((item) => {
    const row = document.createElement('tr');
    [item.patientName, item.doctorName, formatDate(item.date), String(item.time).slice(0, 5)].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });
    const statusCell = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = 'schedule-status';
    badge.textContent = item.status;
    statusCell.append(badge);
    row.append(statusCell);
    const actions = document.createElement('td');
    if (item.status === 'Scheduled') {
      const complete = document.createElement('button');
      complete.className = 'patient-delete';
      complete.type = 'button';
      complete.textContent = 'Complete';
      complete.addEventListener('click', () => updateStatus(item, 'Completed'));
      const cancel = document.createElement('button');
      cancel.className = 'patient-delete';
      cancel.type = 'button';
      cancel.textContent = 'Cancel';
      cancel.addEventListener('click', () => updateStatus(item, 'Cancelled'));
      actions.append(complete, document.createTextNode(' '), cancel);
    } else {
      actions.textContent = '—';
    }
    row.append(actions);
    appointmentTableBody.append(row);
  });
  appointmentCount.textContent = `${appointments.length} ${appointments.length === 1 ? 'appointment' : 'appointments'}`;
  appointmentEmptyState.textContent = matches.length ? '' : 'No appointments match your search and filter.';
}

async function loadAppointments() {
  if (!await window.CarePoint.requireAdmin()) return;
  try {
    const params = new URLSearchParams();
    if (appointmentSearch.value.trim()) params.set('q', appointmentSearch.value.trim());
    if (appointmentStatusFilter.value) params.set('status', appointmentStatusFilter.value);
    const suffix = params.size ? `?${params}` : '';
    appointments = (await window.CarePoint.request(`/appointments${suffix}`)).appointments;
    renderAppointments();
  } catch (error) {
    window.CarePoint.showMessage(appointmentFeedback, error.message, true);
  }
}

async function loadOptions() {
  const [patientData, doctorData] = await Promise.all([
    window.CarePoint.request('/patients'),
    window.CarePoint.request('/doctors?active=true'),
  ]);
  fillSelect(patientSelect, patientData.patients, 'Select a patient');
  fillSelect(doctorSelect, doctorData.doctors, 'Select an active doctor');
}

async function updateStatus(appointment, status) {
  if (status === 'Cancelled' && !confirm('Cancel this appointment? The time slot will become available again.')) return;
  try {
    await window.CarePoint.send(`/appointments/${appointment.id}`, 'PATCH', { status });
    window.CarePoint.showMessage(appointmentFeedback, `Appointment ${status.toLowerCase()}.`);
    await loadAppointments();
  } catch (error) {
    window.CarePoint.showMessage(appointmentFeedback, error.message, true);
  }
}

appointmentForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!appointmentForm.reportValidity()) return;
  try {
    await window.CarePoint.send('/appointments', 'POST', {
      patientId: Number(patientSelect.value),
      doctorId: Number(doctorSelect.value),
      date: appointmentDate.value,
      time: document.querySelector('#appointment-time').value,
    });
    appointmentForm.reset();
    appointmentDate.min = localDateString(new Date());
    window.CarePoint.showMessage(appointmentFeedback, 'Appointment booked and saved.');
    await loadAppointments();
  } catch (error) {
    window.CarePoint.showMessage(appointmentFeedback, error.message, true);
  }
});

appointmentSearch?.addEventListener('input', loadAppointments);
appointmentStatusFilter?.addEventListener('change', loadAppointments);
appointmentDate.min = localDateString(new Date());
loadOptions().then(loadAppointments).catch((error) => {
  window.CarePoint.showMessage(appointmentFeedback, error.message, true);
});
