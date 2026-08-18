document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  const handleNavScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll();

  // ===== MOBILE MENU =====
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });

  // ===== ACTIVE NAV LINK =====
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (id && scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', updateActiveNav);

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('.stat-number');
  let counterObserved = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.dataset.count;
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const tick = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(tick);
        } else {
          counter.textContent = target;
        }
      };
      tick();
    });
  };

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counterObserved) {
        counterObserved = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ===== SCROLL ANIMATIONS =====
  const fadeElements = document.querySelectorAll(
    '.sobre-grid, .servico-card, .diff-item, .resultado-content, .depoimento-card, .contato-info, .contato-form-wrapper'
  );

  fadeElements.forEach(el => el.classList.add('fade-in'));

  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  fadeElements.forEach(el => fadeObserver.observe(el));

  // ===== CAROUSEL =====
  const slides = document.querySelectorAll('.resultado-slide');
  const dotsContainer = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentSlide = 0;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('carousel-dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dotsContainer.children[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dotsContainer.children[currentSlide].classList.add('active');
  }

  prevBtn.addEventListener('click', () => {
    goToSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1);
  });

  nextBtn.addEventListener('click', () => {
    goToSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
  });

  // Auto-slide
  let autoSlide = setInterval(() => {
    goToSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
  }, 5000);

  const carouselArea = document.getElementById('resultadosCarousel');
  carouselArea.addEventListener('mouseenter', () => clearInterval(autoSlide));
  carouselArea.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => {
      goToSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
    }, 5000);
  });

  // ===== FORM => WHATSAPP =====
  const form = document.getElementById('contatoForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const servico = document.getElementById('servico').value;
    const mensagem = document.getElementById('mensagem').value.trim();

    if (!nome || !telefone || !servico) return;

    const text = `Olá! Gostaria de agendar uma avaliação.%0A%0A` +
      `*Nome:* ${nome}%0A` +
      `*Telefone:* ${telefone}%0A` +
      `*Interesse:* ${servico}` +
      (mensagem ? `%0A*Mensagem:* ${mensagem}` : '');

    window.open(`https://wa.me/5511999999999?text=${text}`, '_blank');
  });

});
