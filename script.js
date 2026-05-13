function toggleAudio() {
  const audio = document.getElementById('backgroundAudio');
  const button = document.getElementById('audioToggle');
  if (!audio || !button) {
    return;
  }

  if (audio.paused) {
    audio.play().catch(() => null);
    button.innerHTML = '🔇 إيقاف الموسيقى';
  } else {
    audio.pause();
    button.innerHTML = '🎶 تشغيل الموسيقى الهادئة';
  }
}

let carouselSlides = [];
let carouselDots = [];
let carouselIndex = 0;
let carouselTimer = null;

function setSlide(index) {
  if (!carouselSlides.length) return;
  carouselSlides[carouselIndex].classList.remove('active');
  carouselDots[carouselIndex].classList.remove('active');
  carouselIndex = index;
  carouselSlides[carouselIndex].classList.add('active');
  carouselDots[carouselIndex].classList.add('active');
}

function initCarousel() {
  carouselSlides = Array.from(document.querySelectorAll('.hero-slider .slide'));
  carouselDots = Array.from(document.querySelectorAll('.hero-dots .dot'));
  if (!carouselSlides.length || !carouselDots.length) return;

  carouselDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      setSlide(index);
      resetCarousel();
    });
  });

  carouselTimer = setInterval(() => {
    setSlide((carouselIndex + 1) % carouselSlides.length);
  }, 5000);
}

function resetCarousel() {
  if (carouselTimer) {
    clearInterval(carouselTimer);
  }
  carouselTimer = setInterval(() => {
    setSlide((carouselIndex + 1) % carouselSlides.length);
  }, 5000);
}

function submitContactForm(form) {
  alert('شكراً لتواصلك معنا! سنعاود الاتصال بك قريباً.');
  form.reset();
}

function submitReservationForm(form) {
  alert('تم إرسال طلب الحجز. سنؤكد وقت الحجز قريباً.');
  form.reset();
}

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  const button = document.getElementById('dark-mode-toggle');
  if (document.body.classList.contains('dark-mode')) {
    button.innerHTML = '☀️';
    localStorage.setItem('darkMode', 'enabled');
  } else {
    button.innerHTML = '🌙';
    localStorage.setItem('darkMode', 'disabled');
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.querySelector('.contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();
      submitContactForm(contactForm);
    });
  }

  const reservationForm = document.querySelector('.reservation-form');
  if (reservationForm) {
    reservationForm.addEventListener('submit', function(event) {
      event.preventDefault();
      submitReservationForm(reservationForm);
    });
  }

  const audio = document.getElementById('backgroundAudio');
  const button = document.getElementById('audioToggle');
  if (audio && button) {
    button.innerHTML = audio.paused ? '🎶 تشغيل الموسيقى الهادئة' : '🔇 إيقاف الموسيقى';
  }

  initCarousel();

  const darkModeButton = document.getElementById('dark-mode-toggle');
  if (darkModeButton) {
    darkModeButton.addEventListener('click', toggleDarkMode);
    // Check for saved theme preference
    if (localStorage.getItem('darkMode') === 'enabled') {
      document.body.classList.add('dark-mode');
      darkModeButton.innerHTML = '☀️';
    } else {
      darkModeButton.innerHTML = '🌙';
    }
  }
});
