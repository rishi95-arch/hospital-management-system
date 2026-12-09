const doctorForm = document.querySelector('#doctor-form');
const doctorTableBody = document.querySelector('#doctor-table-body');
const doctorSearch = document.querySelector('#doctor-search');
const doctorCount = document.querySelector('#doctor-count');
const doctorEmptyState = document.querySelector('#doctor-empty-state');
const doctorFeedback = document.querySelector('#doctor-feedback');
let doctors = [];

function showDoctorMessage(message, isError = false) {
  window.CarePoint.showMessage(doctorFeedback, message, isError);
}

function renderDoctors(searchText = '') {
  const query = searchText.trim().toLocaleLowerCase();
  const matches = doctors.filter((doctor) => `${doctor.name} ${doctor.department}`.toLocaleLowerCase().includes(query));
  doctorTableBody.replaceChildren();
  matches.forEach((doctor) => {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    const avatar = document.createElement('span');
    avatar.className = 'doctor-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = doctor.name.split(/\s+/).slice(-2).map((part) => part[0]).join('').toUpperCase();
    const name = document.createElement('span');
    name.textContent = doctor.name;
    nameCell.append(avatar, name);
    row.append(nameCell);
    [doctor.department, `${doctor.experience ?? 0} years`, doctor.phone || '—'].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });
    const statusCell = document.createElement('td');
    const status = document.createElement('span');
    status.className = 'doctor-availability';
    status.textContent = doctor.isActive ? 'Active' : 'Inactive';
    statusCell.append(status);
    row.append(statusCell);
    const actions = document.createElement('td');
    const edit = document.createElement('button');
    edit.className = 'patient-delete';
    edit.type = 'button';
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => editDoctor(doctor));
    const toggle = document.createElement('button');
    toggle.className = 'patient-delete';
    toggle.type = 'button';
    toggle.textContent = doctor.isActive ? 'Deactivate' : 'Reactivate';
    toggle.addEventListener('click', () => setDoctorActive(doctor, !doctor.isActive));
    actions.append(edit, document.createTextNode(' '), toggle);
    row.append(actions);
    doctorTableBody.append(row);
  });
  doctorCount.textContent = `${doctors.length} ${doctors.length === 1 ? 'doctor' : 'doctors'}`;
  doctorEmptyState.textContent = matches.length ? '' : 'No doctors match your search.';
}

async function loadDoctors() {
  if (!await window.CarePoint.requireAdmin()) return;
  try {
    doctors = (await window.CarePoint.request('/doctors')).doctors;
    renderDoctors(doctorSearch.value);
  } catch (error) {
    showDoctorMessage(error.message, true);
  }
}

async function editDoctor(doctor) {
  const name = prompt('Doctor full name:', doctor.name);
  if (name === null) return;
  const department = prompt('Department:', doctor.department);
  if (department === null) return;
  const experience = prompt('Years of experience:', doctor.experience ?? 0);
  if (experience === null) return;
  const phone = prompt('Phone number:', doctor.phone || '');
  if (phone === null) return;
  try {
    await window.CarePoint.send(`/doctors/${doctor.id}`, 'PUT', { name, department, experience: Number(experience), phone });
    showDoctorMessage('Doctor record updated.');
    await loadDoctors();
  } catch (error) {
    showDoctorMessage(error.message, true);
  }
}

async function setDoctorActive(doctor, isActive) {
  try {
    await window.CarePoint.send(`/doctors/${doctor.id}`, 'PATCH', { isActive });
    showDoctorMessage(isActive ? 'Doctor reactivated.' : 'Doctor deactivated.');
    await loadDoctors();
  } catch (error) {
    showDoctorMessage(error.message, true);
  }
}

doctorForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!doctorForm.reportValidity()) return;
  const values = new FormData(doctorForm);
  try {
    await window.CarePoint.send('/doctors', 'POST', {
      name: String(values.get('name')).trim(),
      department: String(values.get('department')).trim(),
      experience: values.get('experience') ? Number(values.get('experience')) : null,
      phone: String(values.get('phone')).trim(),
    });
    doctorForm.reset();
    doctorSearch.value = '';
    showDoctorMessage('Doctor added and saved.');
    await loadDoctors();
  } catch (error) {
    showDoctorMessage(error.message, true);
  }
});

doctorSearch?.addEventListener('input', () => renderDoctors(doctorSearch.value));
loadDoctors();
