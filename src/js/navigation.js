export function initNavigation() {
  const header = document.querySelector('.header');
  const menuToggle = document.querySelector('#menuToggle');
  const mobileDrawer = document.querySelector('#mobileDrawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  
  // Screen elements
  const welcomeScreen = document.querySelector('#welcomeScreen');
  const appDashboard = document.querySelector('#appDashboard');
  const featureSections = document.querySelectorAll('.feature-section');
  const enterAppBtns = document.querySelectorAll('.btn-enter-app');
  const backToDashBtns = document.querySelectorAll('.btn-back-dash');
  const featureHubCards = document.querySelectorAll('.app-feature-card');
  const backToWelcomeBtn = document.querySelector('#backToWelcomeBtn');

  // Sticky header background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // Mobile drawer toggle
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isActive = mobileDrawer.classList.toggle('active');
      document.body.style.overflow = isActive ? 'hidden' : '';
      
      const spans = menuToggle.querySelectorAll('span');
      if (isActive) {
        spans[0].style.transform = 'rotate(45deg) translate(5deg, 5deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5deg, -5deg)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    drawerLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          e.preventDefault();
          showFeatureSection(targetId.substring(1));
        }
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // Screen Switcher Functions
  function openDashboard() {
    if (welcomeScreen) welcomeScreen.style.display = 'none';
    if (appDashboard) {
      appDashboard.style.display = 'block';
      appDashboard.scrollIntoView({ behavior: 'smooth' });
    }
    featureSections.forEach(sec => sec.style.display = 'none');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openWelcomeScreen() {
    if (welcomeScreen) welcomeScreen.style.display = 'block';
    if (appDashboard) appDashboard.style.display = 'none';
    featureSections.forEach(sec => sec.style.display = 'none');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showFeatureSection(sectionId) {
    if (welcomeScreen) welcomeScreen.style.display = 'none';
    if (appDashboard) appDashboard.style.display = 'none';

    featureSections.forEach(sec => {
      if (sec.id === sectionId) {
        sec.style.display = 'block';
        sec.scrollIntoView({ behavior: 'smooth' });
      } else {
        sec.style.display = 'none';
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Enter App triggers
  enterAppBtns.forEach(btn => {
    btn.addEventListener('click', openDashboard);
  });

  // Back to Dashboard triggers
  backToDashBtns.forEach(btn => {
    btn.addEventListener('click', openDashboard);
  });

  // Back to Welcome Screen
  if (backToWelcomeBtn) {
    backToWelcomeBtn.addEventListener('click', openWelcomeScreen);
  }

  // Feature Hub Card click triggers (Photos -> Gallery, Equipment -> Equipment Showcase, etc.)
  featureHubCards.forEach(card => {
    card.addEventListener('click', () => {
      const targetSection = card.getAttribute('data-target');
      if (targetSection) {
        showFeatureSection(targetSection);
      }
    });
  });

  // Expose global nav helpers
  window.showFeatureSection = showFeatureSection;
  window.openDashboard = openDashboard;
  window.openWelcomeScreen = openWelcomeScreen;
}
