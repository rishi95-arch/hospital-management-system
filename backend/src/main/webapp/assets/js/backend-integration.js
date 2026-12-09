/* Runtime adapter for the existing CarePoint UI. The original frontend source is packaged unchanged. */
(() => {
  'use strict';

  const page = location.pathname.split('/').pop();
  const loginPage = page === 'login.html';
  const root = document.querySelector('main');

  async function api(path, options = {}) {
    const response = await fetch(`${location.origin}${contextPath()}/api${path}`, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    if (response.status === 204) return null;
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      // A signed-out session is a normal result; other errors must not look like a logout.
      if (response.status === 401 && path === '/auth/session') return body;
      if (response.status === 401 && !path.startsWith('/auth/')) location.assign(`${contextPath()}/frontend/login.html`);
      throw new Error(body.error || 'The request could not be completed.');
    }
    return body;
  }

  function contextPath() {
    const marker = '/frontend/';
    const index = location.pathname.indexOf(marker);
    return index < 0 ? '' : location.pathname.slice(0, index);
  }
  function message(element, text, error = false) {
    if (!element) return;
    element.textContent = text;
    element.classList.toggle('is-error', error);
    element.classList.toggle('status-notice', !error);
  }
  function textCell(row, value) {
    const cell = document.createElement('td'); cell.textContent = value ?? '—'; row.append(cell); return cell;
  }
  function actionButton(label, action, id) {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'button button-small';
    button.textContent = label; button.dataset.action = action; button.dataset.id = String(id); return button;
  }
  function ageFromDob(dob) {
    if (!dob) return '';
    const birth = new Date(`${dob}T00:00:00`); const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age -= 1;
    return String(age);
  }
  function dobFromAge(age) {
    const date = new Date(); date.setFullYear(date.getFullYear() - Number(age));
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
  function formatDate(value) {
    if (!value) return '—';
    const [y, m, d] = value.split('-').map(Number);
    return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(y, m - 1, d));
  }
  function formatTime(value) {
    if (!value) return '—';
    const [h, m] = value.split(':').map(Number);
    return new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date(2026, 0, 1, h, m));
  }
  function localDateString(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
  async function guardAndRun() {
    let session;
    try { session = await api('/auth/session'); }
    catch (error) {
      if (loginPage) wireLogin();
      const status = document.querySelector('#login-status') || document.querySelector('#patient-feedback') || document.querySelector('#appointment-feedback') || document.querySelector('.demo-banner');
      message(status, 'Could not verify your sign-in right now. Please refresh and try again. ' + error.message, true);
      return;
    }
    if (loginPage) {
      if (session.authenticated) location.replace(`${contextPath()}/frontend/dashboard.html`);
      wireLogin(); return;
    }
    if (!session.authenticated) { location.replace(`${contextPath()}/frontend/login.html`); return; }
    document.querySelectorAll('.sidebar-logout').forEach((link) => {
      link.textContent = '↪ Sign out';
      link.addEventListener('click', async (event) => { event.preventDefault(); await api('/auth/logout', { method: 'POST' }).catch(() => {}); location.assign(`${contextPath()}/frontend/login.html`); });
    });
    if (page === 'patients.html') await wirePatients();
    if (page === 'doctors.html') await wireDoctors();
    if (page === 'appointments.html') await wireAppointments();
    if (page === 'dashboard.html') await wireDashboard();
  }

  function wireLogin() {
    const form = document.querySelector('#admin-login-form'); const status = document.querySelector('#login-status');
    if (!form) return;
    form.addEventListener('submit', async (event) => {
      event.preventDefault(); event.stopImmediatePropagation();
      const username = document.querySelector('#username').value.trim(); const password = document.querySelector('#password').value;
      try { await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }); location.assign(`${contextPath()}/frontend/dashboard.html`); }
      catch (error) { message(status, error.message, true); }
    }, true);
    const hint = document.querySelector('.field-hint'); if (hint) hint.textContent = 'Use the administrator account configured for this application.';
    const safe = document.querySelector('.auth-safe-note p'); if (safe) safe.textContent = 'Credentials are sent to the application server for verification and are not shown in this page.';
  }

  async function wirePatients() {
    const form = document.querySelector('#patient-form'); const body = document.querySelector('#patient-table-body');
    const search = document.querySelector('#patient-search'); const count = document.querySelector('#patient-count');
    const empty = document.querySelector('#patient-empty-state'); const feedback = document.querySelector('#patient-feedback');
    const title = document.querySelector('#add-patient-title'); const submit = form?.querySelector('[type="submit"]');
    let editing = null;
    let existingPatient = null;
    if (!form || !body) return;
    async function refresh(query = search.value) {
      const patients = await api(`/patients?search=${encodeURIComponent(query || '')}`); body.replaceChildren();
      patients.forEach((p) => {
        const row = document.createElement('tr'); const who = document.createElement('td');
        const avatar = document.createElement('span'); avatar.className = 'patient-avatar avatar-mint'; avatar.textContent = p.fullName.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
        const name = document.createElement('span'); name.className = 'table-person'; name.textContent = p.fullName; who.append(avatar, name); row.append(who);
        textCell(row, ageFromDob(p.dateOfBirth)); textCell(row, p.gender); textCell(row, p.phone);
        const actions = document.createElement('td'); actions.append(actionButton('Edit', 'edit-patient', p.patientId), actionButton('Remove', 'delete-patient', p.patientId)); row.append(actions); body.append(row);
      });
      count.textContent = `${patients.length} ${patients.length === 1 ? 'record' : 'records'}`;
      empty.textContent = patients.length ? 'Patient details loaded from the database.' : 'No matching patient records.';
    }
    await refresh();
    search.addEventListener('input', (event) => { event.stopImmediatePropagation(); refresh(search.value).catch((e) => message(feedback, e.message, true)); }, true);
    form.addEventListener('submit', async (event) => {
      event.preventDefault(); event.stopImmediatePropagation();
      if (!form.reportValidity()) return;
      const fd = new FormData(form); const data = { fullName: String(fd.get('name')).trim(), dateOfBirth: dobFromAge(fd.get('age')), gender: fd.get('gender'), phone: String(fd.get('phone')).trim(), email: existingPatient?.email ?? null, address: existingPatient?.address ?? null };
      try {
        await api(editing ? `/patients/${editing}` : '/patients', { method: editing ? 'PUT' : 'POST', body: JSON.stringify(data) });
        message(feedback, editing ? 'Patient updated in the database.' : 'Patient added to the database.'); form.reset(); editing = null; existingPatient = null;
        if (title) title.textContent = 'Add a patient'; if (submit) submit.textContent = '＋ Add patient'; await refresh('');
      } catch (error) { message(feedback, error.message, true); }
    }, true);
    body.addEventListener('click', async (event) => {
      const button = event.target.closest('button[data-action]'); if (!button) return;
      const id = Number(button.dataset.id);
      try {
        if (button.dataset.action === 'delete-patient') {
          if (!window.confirm('Remove this patient record? Records with appointment history cannot be removed.')) return;
          await api(`/patients/${id}`, { method: 'DELETE' }); message(feedback, 'Patient removed from the database.'); await refresh();
        }
        if (button.dataset.action === 'edit-patient') {
          const p = await api(`/patients/${id}`); editing = id; existingPatient = p; form.elements.name.value = p.fullName; form.elements.age.value = ageFromDob(p.dateOfBirth);
          form.elements.gender.value = p.gender || ''; form.elements.phone.value = p.phone; title.textContent = 'Edit patient'; submit.textContent = 'Save changes'; form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } catch (error) { message(feedback, error.message, true); }
    });
  }

  async function wireDoctors() {
    const panel = document.querySelector('.doctor-list-panel'); const body = document.querySelector('#doctor-table-body');
    const search = document.querySelector('#doctor-search'); const count = document.querySelector('#doctor-count'); const empty = document.querySelector('#doctor-empty-state');
    if (!panel || !body) return;
    if (!document.querySelector('#backend-doctor-form-styles')) {
      const stylesheet=document.createElement('link');stylesheet.id='backend-doctor-form-styles';stylesheet.rel='stylesheet';stylesheet.href=`${contextPath()}/frontend/css/patients.css`;document.head.append(stylesheet);
    }
    const formPanel = document.createElement('section'); formPanel.className = 'patient-form-panel';
    formPanel.innerHTML = '<div class="patient-panel-heading"><div><p class="eyebrow"><span></span> CARE TEAM</p><h2>Add a doctor</h2></div></div><form class="patient-form" id="backend-doctor-form"><label class="patient-field patient-field-name">Full name <input name="fullName" maxlength="120" required></label><label class="patient-field">Department <input name="department" maxlength="100" required></label><label class="patient-field">Qualification <input name="qualification" maxlength="120"></label><label class="patient-field">Phone <input name="phone" maxlength="25"></label><label class="patient-field">Email <input name="email" type="email" maxlength="120"></label><label class="patient-field">Years experience <input name="yearsExperience" type="number" min="0" max="80"></label><button class="patient-submit" type="submit">Add doctor</button></form><p id="backend-doctor-feedback" class="patient-feedback" role="status" aria-live="polite"></p>';
    panel.before(formPanel);
    const form = formPanel.querySelector('form'); const feedback = formPanel.querySelector('#backend-doctor-feedback');
    let editing = null;
    let editingActive = true;
    async function refresh(query = search.value) {
      const doctors = await api(`/doctors?search=${encodeURIComponent(query || '')}&includeInactive=true`); body.replaceChildren();
      doctors.forEach((d) => {
        const row = document.createElement('tr'); const cell = document.createElement('td'); const avatar = document.createElement('span'); avatar.className = 'doctor-avatar'; avatar.textContent = d.fullName.split(/\s+/).slice(-2).map((w) => w[0]).join('').toUpperCase();
        const name = document.createElement('span'); name.textContent = d.fullName; cell.append(avatar, name); row.append(cell); textCell(row, d.department); textCell(row, d.yearsExperience == null ? '—' : `${d.yearsExperience} years`); textCell(row, d.phone); textCell(row, d.active ? 'Active' : 'Inactive');
        const actions = document.createElement('td'); actions.append(actionButton('Edit', 'edit-doctor', d.doctorId), actionButton(d.active ? 'Deactivate' : 'Reactivate', d.active ? 'deactivate-doctor' : 'reactivate-doctor', d.doctorId)); row.append(actions); body.append(row);
      });
      const header=panel.querySelector('thead tr');if(header&&!header.querySelector('[data-backend-action-header]')){const th=document.createElement('th');th.scope='col';th.textContent='ACTIONS';th.dataset.backendActionHeader='true';header.append(th);}
      count.textContent = `${doctors.length} ${doctors.length === 1 ? 'doctor' : 'doctors'}`; empty.textContent = doctors.length ? 'Doctor records loaded from the database.' : 'No doctors match your search.';
    }
    await refresh();
    search.addEventListener('input', (e) => { e.stopImmediatePropagation(); refresh(search.value).catch((x) => message(feedback, x.message, true)); }, true);
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); if (!form.reportValidity()) return;
      const fd = new FormData(form); const data = Object.fromEntries(fd); data.yearsExperience = data.yearsExperience ? Number(data.yearsExperience) : null; data.active = editingActive;
      try { await api(editing ? `/doctors/${editing}` : '/doctors', { method: editing ? 'PUT' : 'POST', body: JSON.stringify(data) }); message(feedback, editing ? 'Doctor updated in the database.' : 'Doctor added to the database.'); editing = null; editingActive=true; form.reset(); form.querySelector('[type="submit"]').textContent = 'Add doctor'; await refresh(''); }
      catch (x) { message(feedback, x.message, true); }
    });
    body.addEventListener('click', async (e) => {
      const b=e.target.closest('button[data-action]');if(!b)return;const id=Number(b.dataset.id);
      try {
        if(b.dataset.action==='edit-doctor'){const d=await api(`/doctors/${id}`);editing=id;editingActive=d.active;for(const key of ['fullName','department','qualification','phone','email','yearsExperience'])form.elements[key].value=d[key]??'';form.querySelector('[type="submit"]').textContent='Save changes';form.scrollIntoView({behavior:'smooth',block:'center'});}
        if(b.dataset.action==='deactivate-doctor'){await api(`/doctors/${id}`,{method:'DELETE'});message(feedback,'Doctor deactivated; appointment history is preserved.');await refresh();}
        if(b.dataset.action==='reactivate-doctor'){const d=await api(`/doctors/${id}`);d.active=true;await api(`/doctors/${id}`,{method:'PUT',body:JSON.stringify(d)});message(feedback,'Doctor reactivated.');await refresh();}
      }catch(x){message(feedback,x.message,true);}
    });
  }

  async function wireAppointments() {
    const form=document.querySelector('#appointment-form');const patients=document.querySelector('#appointment-patient');const doctors=document.querySelector('#appointment-doctor');
    const date=document.querySelector('#appointment-date');const search=document.querySelector('#appointment-search');const body=document.querySelector('#appointment-table-body');
    const count=document.querySelector('#appointment-count');const empty=document.querySelector('#appointment-empty-state');const feedback=document.querySelector('#appointment-feedback');
    if(!form||!body)return;
    const [patientRows,doctorRows]=await Promise.all([api('/patients'),api('/doctors')]);
    function options(select,rows,idKey,label){select.replaceChildren(select.options[0].cloneNode(true));rows.forEach((row)=>{const o=document.createElement('option');o.value=row[idKey];o.textContent=label(row);select.append(o);});}
    options(patients,patientRows,'patientId',(p)=>p.fullName);options(doctors,doctorRows.filter((d)=>d.active),'doctorId',(d)=>`${d.fullName} — ${d.department}`);
    date.min=localDateString();
    async function refresh(query=search.value){
      const rows=await api(`/appointments?search=${encodeURIComponent(query||'')}`);body.replaceChildren();
      rows.forEach((row)=>{const a=row.appointment;const tr=document.createElement('tr');textCell(tr,row.patientName);textCell(tr,row.doctorName);textCell(tr,formatDate(a.appointmentDate));textCell(tr,formatTime(a.appointmentTime));textCell(tr,a.status);
        const actions=document.createElement('td');const state=document.createElement('select');state.setAttribute('aria-label',`Update status for ${row.patientName}`);['Scheduled','Completed','Cancelled'].forEach((v)=>{const o=document.createElement('option');o.value=v;o.textContent=v;o.selected=v===a.status;state.append(o);});state.dataset.id=a.appointmentId;state.dataset.action='status';actions.append(state,actionButton('Save status','save-status',a.appointmentId));if(a.status==='Scheduled')actions.append(actionButton('Cancel','cancel-appointment',a.appointmentId));tr.append(actions);body.append(tr);
      });
      panelHeader();count.textContent=`${rows.length} ${rows.length===1?'appointment':'appointments'}`;empty.textContent=rows.length?'Appointments loaded from the database.':'No appointments match your search.';
    }
    function panelHeader(){const header=document.querySelector('.schedule-table thead tr');if(header&&!header.querySelector('[data-backend-action-header]')){const th=document.createElement('th');th.scope='col';th.textContent='ACTIONS';th.dataset.backendActionHeader='true';header.append(th);}}
    await refresh();
    search.addEventListener('input',(e)=>{e.stopImmediatePropagation();refresh(search.value).catch((x)=>message(feedback,x.message,true));},true);
    form.addEventListener('submit',async(e)=>{e.preventDefault();e.stopImmediatePropagation();if(!form.reportValidity())return;const fd=new FormData(form);const data={patientId:Number(fd.get('patient')),doctorId:Number(fd.get('doctor')),appointmentDate:fd.get('date'),appointmentTime:fd.get('time'),reason:null,status:'Scheduled'};
      try{await api('/appointments',{method:'POST',body:JSON.stringify(data)});message(feedback,'Appointment saved to the database.');form.reset();date.min=localDateString();await refresh('');}catch(x){message(feedback,x.message,true);}
    },true);
    body.addEventListener('click',async(e)=>{const b=e.target.closest('button[data-action]');if(!b)return;const id=Number(b.dataset.id);try{
      if(b.dataset.action==='cancel-appointment'){await api(`/appointments/${id}`,{method:'DELETE'});message(feedback,'Appointment cancelled.');await refresh();}
      if(b.dataset.action==='save-status'){const row=await api(`/appointments/${id}`);const a=row.appointment;a.status=body.querySelector(`select[data-id="${id}"]`).value;await api(`/appointments/${id}`,{method:'PUT',body:JSON.stringify(a)});message(feedback,'Appointment status updated.');await refresh();}
    }catch(x){message(feedback,x.message,true);}});
  }

  async function wireDashboard(){
    const data=await api('/dashboard');const values=document.querySelectorAll('.stat-card .stat-value');
    [data.totalPatients,data.totalDoctors,data.totalAppointments].forEach((value,index)=>{if(values[index])values[index].textContent=String(value);});
    const footnotes=document.querySelectorAll('.stat-card .stat-note');footnotes.forEach((x)=>x.textContent='Live database total');
    const banner=document.querySelector('.demo-banner');if(banner)banner.textContent='Dashboard totals are loaded from the hospital database.';
    const table=document.querySelector('.appointments-panel tbody');if(table){table.replaceChildren();data.recentAppointments.forEach((row)=>{const a=row.appointment;const tr=document.createElement('tr');const name=document.createElement('td');name.textContent=row.patientName;tr.append(name);textCell(tr,row.doctorName);textCell(tr,`${formatDate(a.appointmentDate)} · ${formatTime(a.appointmentTime)}`);textCell(tr,a.status);table.append(tr);});}
    const note=document.querySelector('.appointments-panel .table-footnote');if(note)note.textContent='Recent appointments loaded from the database.';
  }

  guardAndRun().catch((error)=>{
    const status=document.querySelector('#login-status')||document.querySelector('#patient-feedback')||document.querySelector('#appointment-feedback')||document.querySelector('.demo-banner');
    message(status,error.message||'Could not load live application data.',true);
  });
})();
