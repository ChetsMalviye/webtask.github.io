// Enhanced interactivity and initialization
document.addEventListener('DOMContentLoaded', () => {
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // AOS init (scroll reveals)
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true, offset: 80 });
  }

  // Simple typed headline (no lib)
  const typedEl = document.getElementById('typed');
  const phrases = ['Hi, I\'m a Student Developer', 'I build innovative web experiences', 'I create digital solutions'];
  let tI = 0, char = 0, direction = 1;
  function stepTyped() {
    typedEl.textContent = phrases[tI].slice(0, char);
    char += direction;
    if (char > phrases[tI].length) {
      direction = -1;
      setTimeout(stepTyped, 1200);
      return;
    }
    if (char < 0) {
      direction = 1;
      tI = (tI + 1) % phrases.length;
      char = 0;
    }
    setTimeout(stepTyped, 60);
  }
  stepTyped();

  // Theme toggle with localStorage
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved) root.setAttribute('data-theme', saved);
  themeToggle.addEventListener('click', () => {
    const cur = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', cur);
    localStorage.setItem('theme', cur);
    themeToggle.setAttribute('aria-pressed', cur === 'light');
    themeToggle.textContent = cur === 'light' ? '🌙' : '☀️';
  });

  // Contact form: client-side validate and fake submit
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (!fd.get('name') || !fd.get('email') || !fd.get('message')) {
      alert('Please fill all fields.');
      return;
    }
    // simulated success
    alert('Thanks! Message sent (simulated).');
    form.reset();
  });

  // Copy email
  document.getElementById('copy-email').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('your.email@example.com');
      alert('Email copied to clipboard');
    } catch (err) {
      alert('Copy failed — email: your.email@example.com');
    }
  });

  // GSAP subtle intro if available
  if (window.gsap) {
    gsap.from('.hero-text h1', { y: 20, opacity: 0, duration: 0.7, delay: .2 });
    gsap.from('.hero-ctas .btn', { y: 12, opacity: 0, duration: 0.6, stagger: .08, delay: .4 });
    gsap.from('.hero-visual', { x: 20, opacity: 0, duration: 0.8, delay: .6 });

    // Enhanced 3D background animation with extra ordinary translations
    gsap.timeline({ repeat: -1 })
      .to('.hero-bg', {
        rotationY: 360,
        duration: 20,
        ease: 'none'
      })
      .to('.hero-bg', {
        scale: 1.1,
        duration: 10,
        ease: 'power2.inOut',
        yoyo: true
      }, 0)
      .to('.hero-bg', {
        skewX: 5,
        duration: 15,
        ease: 'sine.inOut',
        yoyo: true
      }, 5);
  }

  // Smooth scrolling for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Swiper initialization for projects
  if (typeof Swiper !== 'undefined') {
    new Swiper('.projects-swiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
    });
  }

  // Project modal functionality
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.querySelector('.modal-close');

  document.querySelectorAll('[data-modal]').forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-modal');
      const projectData = getProjectData(projectId);
      modalBody.innerHTML = projectData;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function getProjectData(id) {
    const projects = {
      project1: `
        <h2>E-commerce Platform</h2>
        <img src="https://via.placeholder.com/600x300/06b6d4/ffffff?text=E-commerce+Platform" alt="E-commerce Platform" style="width: 100%; border-radius: 8px; margin: 1rem 0;">
        <p>A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, product catalog, shopping cart, and payment integration.</p>
        <h3>Technologies Used:</h3>
        <ul>
          <li>React for frontend UI</li>
          <li>Node.js and Express for backend API</li>
          <li>MongoDB for database</li>
          <li>Stripe for payment processing</li>
        </ul>
        <a href="#" class="btn primary" style="margin-top: 1rem;">View Live Demo</a>
      `,
      project2: `
        <h2>Task Management App</h2>
        <img src="https://via.placeholder.com/600x300/7dd3fc/ffffff?text=Task+Management+App" alt="Task Management App" style="width: 100%; border-radius: 8px; margin: 1rem 0;">
        <p>A collaborative task management tool with real-time updates, built using Vue.js and Firebase. Includes features like drag-and-drop task organization, team collaboration, and progress tracking.</p>
        <h3>Technologies Used:</h3>
        <ul>
          <li>Vue.js for reactive UI</li>
          <li>Firebase for real-time database</li>
          <li>SCSS for styling</li>
          <li>Vuex for state management</li>
        </ul>
        <a href="#" class="btn primary" style="margin-top: 1rem;">View Live Demo</a>
      `,
      project3: `
        <h2>Weather Dashboard</h2>
        <img src="https://via.placeholder.com/600x300/a8b3c7/ffffff?text=Weather+Dashboard" alt="Weather Dashboard" style="width: 100%; border-radius: 8px; margin: 1rem 0;">
        <p>An interactive weather dashboard that provides current weather conditions and forecasts. Features location-based weather data, beautiful visualizations, and responsive design.</p>
        <h3>Technologies Used:</h3>
        <ul>
          <li>Vanilla JavaScript</li>
          <li>OpenWeatherMap API</li>
          <li>CSS Grid and Flexbox</li>
          <li>Local Storage for user preferences</li>
        </ul>
        <a href="#" class="btn primary" style="margin-top: 1rem;">View Live Demo</a>
      `
    };
    return projects[id] || '<p>Project details not found.</p>';
  }

  // Form validation enhancement
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => {
      validateField(input);
    });
  });

  function validateField(field) {
    const value = field.value.trim();
    const label = field.previousElementSibling;
    if (field.hasAttribute('required') && !value) {
      field.style.borderColor = '#ef4444';
      if (label) label.style.color = '#ef4444';
    } else {
      field.style.borderColor = '';
      if (label) label.style.color = '';
    }
  }

  // Intersection Observer for animations (fallback for AOS)
  if (!window.AOS && window.IntersectionObserver) {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(30px)';
      section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(section);
    });
  }
});
