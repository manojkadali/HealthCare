
requireAuth();
document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('patient-form');
  const list = document.getElementById('patients-list');
  async function loadPatients() {
    list.innerHTML = '';
    const patients = await apiRequest('/patients');
    patients.forEach(p => {
      const div = document.createElement('div');
      div.className = 'list-item';
      div.innerHTML = `<span>${p.name} (${p.age})</span>
        <button onclick="deletePatient(${p.id})">Delete</button>`;
      list.appendChild(div);
    });
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value;
    const age = form.age.value;
    try { await apiRequest('/patients', 'POST', { name, age }); form.reset(); loadPatients(); }
    catch (err) { alert(err.message); }
  });
  window.deletePatient = async (id) => { try { await apiRequest(`/patients/${id}`, 'DELETE'); loadPatients(); } catch (err) { alert(err.message); } };
  loadPatients();
});
