// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Testimonial slider
let testimonials = document.querySelectorAll('.testimonial');
let index = 0;
setInterval(() => {
  testimonials[index].classList.remove('active');
  index = (index + 1) % testimonials.length;
  testimonials[index].classList.add('active');
}, 4000);

// WhatsApp contact form
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('Aachal').value;
  const number = document.getElementById('9827067415').value;
  const message = document.getElementById('welcome to silai ghar').value;

  const businessNumber = '9779827067415'; // ← change to your WhatsApp number
  const url = `https://wa.me/${businessNumber}?text=Hello%20Silai%20Ghar,%20I%20am%20${name}.%20My%20number%20is%20${number}.%20Message:%20${message}`;
  window.open(url, '_blank');
});
