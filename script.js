const themeToggle = document.getElementById('themeToggle');
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

function updateThemeText() {
  const isDark = document.body.classList.contains('dark-theme');
  themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  updateThemeText();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();

  if (!name || !email) {
    formMessage.textContent = 'Please enter your name and email.';
    return;
  }

  formMessage.textContent = `Thanks, ${name}! Your message has been received.`;
  form.reset();
});

updateThemeText();
