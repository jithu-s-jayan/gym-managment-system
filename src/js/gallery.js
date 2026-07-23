export function initGallery() {
  const filterBtns = document.querySelectorAll('.gallery-tab-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.querySelector('#lightboxModal');
  const lightboxImg = document.querySelector('#lightboxImg');
  const lightboxCaption = document.querySelector('#lightboxCaption');
  const lightboxClose = document.querySelector('#lightboxClose');
  const lightboxPrev = document.querySelector('#lightboxPrev');
  const lightboxNext = document.querySelector('#lightboxNext');

  let currentGalleryList = Array.from(galleryItems);
  let currentIndex = 0;

  // Filter functionality
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter') || 'all';

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          item.style.animation = 'fadeIn 0.4s ease';
        } else {
          item.style.display = 'none';
        }
      });

      currentGalleryList = Array.from(galleryItems).filter(item => item.style.display !== 'none');
    });
  });

  // Lightbox Modal
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.getAttribute('data-caption') || '';
      
      currentIndex = currentGalleryList.indexOf(item);
      if (currentIndex === -1) currentIndex = 0;

      if (lightboxImg && img) lightboxImg.src = img.src;
      if (lightboxCaption) lightboxCaption.textContent = caption;

      lightboxModal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const showLightboxImage = (index) => {
    if (currentGalleryList.length === 0) return;
    if (index < 0) index = currentGalleryList.length - 1;
    if (index >= currentGalleryList.length) index = 0;

    currentIndex = index;
    const item = currentGalleryList[currentIndex];
    const img = item.querySelector('img');
    const caption = item.getAttribute('data-caption') || '';

    if (lightboxImg && img) lightboxImg.src = img.src;
    if (lightboxCaption) lightboxCaption.textContent = caption;
  };

  lightboxClose?.addEventListener('click', () => {
    lightboxModal?.classList.remove('active');
    document.body.style.overflow = '';
  });

  lightboxPrev?.addEventListener('click', () => showLightboxImage(currentIndex - 1));
  lightboxNext?.addEventListener('click', () => showLightboxImage(currentIndex + 1));

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (!lightboxModal?.classList.contains('active')) return;
    if (e.key === 'Escape') {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    } else if (e.key === 'ArrowLeft') {
      showLightboxImage(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      showLightboxImage(currentIndex + 1);
    }
  });
}
