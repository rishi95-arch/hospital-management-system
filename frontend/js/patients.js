const patientForm = document.querySelector('#patient-form');
const patientTableBody = document.querySelector('#patient-table-body');
const patientSearch = document.querySelector('#patient-search');
const patientCount = document.querySelector('#patient-count');
const patientEmptyState = document.querySelector('#patient-empty-state');
const patientFeedback = document.querySelector('#patient-feedback');
let patients = [];

function showPatientMessage(message, isError = false) {
  window.CarePoint.showMessage(patientFeedback, message, isError);
}

function patientPayload(form) {
  const values = new FormData(form);
  return {
    name: String(values.get('name')).trim(),
    age: Number(values.get('age')),
    gender: String(values.get('gender')),
    phone: String(values.get('phone')).trim(),
  };
}

function renderPatients(searchText = '') {
  const query = searchText.trim().toLocaleLowerCase();
  const matches = patients.filter((patient) => `${patient.name} ${patient.phone}`.toLocaleLowerCase().includes(query));
  patientTableBody.replaceChildren();
  matches.forEach((patient) => {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    const avatar = document.createElement('span');
    avatar.className = 'patient-avatar avatar-mint';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = patient.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
    const name = document.createElement('span');
    name.className = 'table-person';
    name.textContent = patient.name;
    nameCell.append(avatar, name);
    row.append(nameCell);
    [patient.age, patient.gender, patient.phone].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = String(value ?? '—');
      row.append(cell);
    });
    const actions = document.createElement('td');
    const edit = document.createElement('button');
    edit.className = 'patient-delete';
    edit.type = 'button';
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => editPatient(patient));
    const remove = document.createElement('button');
    remove.className = 'patient-delete';
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => removePatient(patient));
    actions.append(edit, document.createTextNode(' '), remove);
    row.append(actions);
    patientTableBody.append(row);
  });
  patientCount.textContent = `${patients.length} ${patients.length === 1 ? 'record' : 'records'}`;
  patientEmptyState.textContent = matches.length ? '' : 'No matching patient records.';
}

async function loadPatients() {
  if (!await window.CarePoint.requireAdmin()) return;
  try {
    patients = (await window.CarePoint.request('/patients')).patients;
    renderPatients(patientSearch.value);
  } catch (error) {
    showPatientMessage(error.message, true);
  }
}

async function editPatient(patient) {
  const name = prompt('Patient full name:', patient.name);
  if (name === null) return;
  const age = prompt('Patient age:', patient.age);
  if (age === null) return;
  const gender = prompt('Patient gender:', patient.gender);
  if (gender === null) return;
  const phone = prompt('Patient phone:', patient.phone);
  if (phone === null) return;
  try {
    await window.CarePoint.send(`/patients/${patient.id}`, 'PUT', { name, age: Number(age), gender, phone });
    showPatientMessage('Patient record updated.');
    await loadPatients();
  } catch (error) {
    showPatientMessage(error.message, true);
  }
}

async function removePatient(patient) {
  if (!confirm(`Remove ${patient.name}? Records linked to appointments cannot be removed.`)) return;
  try {
    await window.CarePoint.send(`/patients/${patient.id}`, 'DELETE', {});
    showPatientMessage('Patient record removed.');
    await loadPatients();
  } catch (error) {
    showPatientMessage(error.message, true);
  }
}

patientForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!patientForm.reportValidity()) return;
  try {
    await window.CarePoint.send('/patients', 'POST', patientPayload(patientForm));
    patientForm.reset();
    patientSearch.value = '';
    showPatientMessage('Patient added and saved.');
    await loadPatients();
  } catch (error) {
    showPatientMessage(error.message, true);
  }
});

patientSearch?.addEventListener('input', () => renderPatients(patientSearch.value));
loadPatients();
