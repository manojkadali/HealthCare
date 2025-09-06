
requireAuth();
document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('doctor-form');
  const list = document.getElementById('doctors-list');
  async function loadDoctors() {
    list.innerHTML = '';
    const doctors = await apiRequest('/doctors');
    doctors.forEach(d => {
      const div = document.createElement('div');
      div.className = 'list-item';
      div.innerHTML = `<span>${d.name} (${d.specialization})</span>
        <button onclick="deleteDoctor(${d.id})">Delete</button>`;
      list.appendChild(div);
    });
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value;
    const specialization = form.specialization.value;
    try { await apiRequest('/doctors', 'POST', { name, specialization }); form.reset(); loadDoctors(); }
    catch (err) { alert(err.message); }
  });
  window.deleteDoctor = async (id) => { try { await apiRequest(`/doctors/${id}`, 'DELETE'); loadDoctors(); } catch (err) { alert(err.message); } };
  loadDoctors();
});
