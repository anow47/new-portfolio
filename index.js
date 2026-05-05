document.addEventListener('DOMContentLoaded', () => {
  const mask = document.querySelector('.mask');
  const showMenuBtn = document.querySelector('.toggle-menu');
  const mobileMenu = document.querySelector('.mobile-ul');
  const logo = document.querySelector('.logo-mobile');
  const header = document.querySelector('.header_container');
  const navLinks = document.querySelectorAll('nav a');
  const scrollElements = document.querySelectorAll('.js-scroll');
  const yearEle = document.querySelector('.year');
  const moreBtn = document.querySelector('.mouse');
  const aboutText = document.getElementById('text');

  const toggleMenu = (show) => {
    mobileMenu.classList.toggle('show-nav-bar', show);
    mask.classList.toggle('transparent', show);
    logo.style.visibility = show ? 'hidden' : 'visible';
  };

  showMenuBtn.addEventListener('click', () => toggleMenu(true));
  mask.addEventListener('click', () => toggleMenu(false));

  document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      navLinks.forEach(link => link.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Scroll elements animation
  const elementInView = (el, dividend = 1) => {
    return el.getBoundingClientRect().top <= window.innerHeight / dividend;
  };

  const elementOutOfView = (el) => {
    return el.getBoundingClientRect().top > window.innerHeight;
  };

  const displayScrollElement = el => el.classList.add('scrolled');
  const hideScrollElement = el => el.classList.remove('scrolled');

  const handleScrollAnimation = () => {
    scrollElements.forEach(el => {
      if (elementInView(el, 1.25)) {
        displayScrollElement(el);
      } else if (elementOutOfView(el)) {
        hideScrollElement(el);
      }
    });

    const allScrolled = document.querySelectorAll('.js-scroll.scrolled').length === scrollElements.length;
    if (allScrolled) window.removeEventListener('scroll', throttledScroll);
  };

  // Throttle scroll for performance
  let throttleTimeout;
  const throttledScroll = () => {
    if (throttleTimeout) return;
    throttleTimeout = setTimeout(() => {
      handleScrollAnimation();
      throttleTimeout = null;
    }, 100);
  };

  window.addEventListener('scroll', throttledScroll);

  // Shrink header on scroll
  window.addEventListener('scroll', () => {
    header.classList.toggle('stick', window.scrollY >= 220);
  });

  // Toggle About Me text
  moreBtn?.addEventListener('click', () => {
    aboutText?.classList.toggle('fade');
  });

  // Hero Animation
  const squares = document.querySelectorAll('.square');

  function animateGrid() {
    anime({
      targets: squares,
      scale: [
        { value: [0, 1.25] },
        { value: 0 }
      ],
      boxShadow: [
        { value: '0 0 1rem 0 currentColor' },
        { value: '0 0 0rem 0 currentColor' }
      ],
      delay: anime.stagger(100, {
        grid: [11, 1], // 11 items, 1 row
        // from: Math.floor(Math.random() * 11)
        from: 'center'
      }),
      easing: 'easeInOutQuad',
      duration: 800,
      complete: animateGrid
    });
  }
  animateGrid();

  // Display current year
  const displayYear = () => new Date().getFullYear();
  if (yearEle) yearEle.textContent = displayYear();
  const options = {
    grid: [13, 13],
    from: 'center',
  };
    
});
