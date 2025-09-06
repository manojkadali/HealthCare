
requireAuth();
document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('mapping-form');
  const list = document.getElementById('mappings-list');
  const patientSelect = document.getElementById('patient-select');
  const doctorSelect = document.getElementById('doctor-select');
  async function loadOptions() {
    const patients = await apiRequest('/patients');
    const doctors = await apiRequest('/doctors');
    patientSelect.innerHTML = patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
    doctorSelect.innerHTML = doctors.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
  }
  async function loadMappings() {
    list.innerHTML = '';
    const mappings = await apiRequest('/mappings');
    mappings.forEach(m => {
      const div = document.createElement('div');
      div.className = 'list-item';
      div.innerHTML = `<span>Patient ${m.patientId} ↔ Doctor ${m.doctorId}</span>
        <button onclick="deleteMapping(${m.id})">Remove</button>`;
      list.appendChild(div);
    });
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const patientId = patientSelect.value;
    const doctorId = doctorSelect.value;
    try { await apiRequest('/mappings', 'POST', { patientId, doctorId }); loadMappings(); }
    catch (err) { alert(err.message); }
  });
  window.deleteMapping = async (id) => { try { await apiRequest(`/mappings/${id}`, 'DELETE'); loadMappings(); } catch (err) { alert(err.message); } };
  await loadOptions(); loadMappings();
});
