const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const yearElements = document.querySelectorAll('#year');
const form = document.querySelector('#contactForm');
const feedback = document.querySelector('#formFeedback');
const recipientEmail = 'azkafaadilaharrafi@gmil.com';

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

if (yearElements.length) {
  const currentYear = new Date().getFullYear();
  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });
}

if (form && feedback) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.querySelector('#name');
    const email = document.querySelector('#email');
    const message = document.querySelector('#message');

    if (!name || !email || !message) {
      return;
    }

    const values = [name.value.trim(), email.value.trim(), message.value.trim()];

    if (values.some((value) => value.length === 0)) {
      feedback.textContent = 'Harap isi semua kolom sebelum mengirim pesan.';
      feedback.style.color = '#fca5a5';
      return;
    }

    const subject = encodeURIComponent(`Pesan dari portofolio: ${name.value.trim()}`);
    const body = encodeURIComponent(`Nama: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\n${message.value.trim()}`);
    const mailtoUrl = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
    feedback.textContent = 'Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi.';
    feedback.style.color = '#86efac';
    form.reset();
  });
}
