export function initHero() {
  const statNumbers = document.querySelectorAll('.stat-number');

  // Hero Frame-by-Frame Sequence Animation
  const heroFrames = document.querySelectorAll('.hero-anim-frame');
  let currentFrameIndex = 0;

  if (heroFrames.length > 0) {
    setInterval(() => {
      heroFrames[currentFrameIndex].classList.remove('active');
      currentFrameIndex = (currentFrameIndex + 1) % heroFrames.length;
      heroFrames[currentFrameIndex].classList.add('active');
    }, 3800);
  }

  // Statistic Counter Observer
  if (statNumbers.length === 0) return;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target') || '0');
      const prefix = stat.getAttribute('data-prefix') || '';
      const suffix = stat.getAttribute('data-suffix') || '';
      const isFloat = stat.getAttribute('data-float') === 'true';
      const duration = 2200;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentVal = easeProgress * target;

        if (isFloat) {
          stat.textContent = `${prefix}${currentVal.toFixed(1)}${suffix}`;
        } else {
          stat.textContent = `${prefix}${Math.floor(currentVal).toLocaleString()}${suffix}`;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    let animated = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          animateCounters();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(heroStats);
  }
}
