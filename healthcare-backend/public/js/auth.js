
document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('register-form');
  const loginForm = document.getElementById('login-form');
  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = registerForm.name.value;
    const email = registerForm.email.value;
    const password = registerForm.password.value;
    try {
      await apiRequest('/auth/register', 'POST', { name, email, password });
      alert('Registered successfully! Please login.');
    } catch (err) { alert(err.message); }
  });
  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = loginForm.email.value;
    const password = loginForm.password.value;
    try {
      const data = await apiRequest('/auth/login', 'POST', { email, password });
      setToken(data.token);
      window.location.href = 'patients.html';
    } catch (err) { alert(err.message); }
  });
});
