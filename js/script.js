// set year
document.getElementById('year').textContent = new Date().getFullYear();

// basic contact form validation + demo
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Form validated and (pretend) submitted — replace this with real handler.');
});
