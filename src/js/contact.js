export function initContact() {
  const contactForm = document.querySelector('#contactForm');
  const joinForm = document.querySelector('#joinForm');
  const trainerForm = document.querySelector('#trainerForm');
  const modalCloses = document.querySelectorAll('.modal-close');
  const modals = document.querySelectorAll('.modal-overlay');

  // Close modals when clicking close button or background overlay
  modalCloses.forEach(btn => {
    btn.addEventListener('click', () => {
      modals.forEach(m => m.classList.remove('active'));
      document.body.style.overflow = '';
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // Toast Notification Trigger
  function showToast(message, type = 'success') {
    const container = document.querySelector('#toastContainer') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 10 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  function createToastContainer() {
    const el = document.createElement('div');
    el.id = 'toastContainer';
    el.className = 'toast-container';
    document.body.appendChild(el);
    return el;
  }

  // Handle Contact Form Submit
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        showToast('Thank you! Your message has been sent successfully. We will reach out shortly!');
        contactForm.reset();
        if (submitBtn) {
          submitBtn.innerHTML = 'Send Message';
          submitBtn.disabled = false;
        }
      }, 1000);
    });
  }

  // Handle Join Form Submit
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('🎉 Congratulations! Your pass / membership has been reserved. Check your email for details.');
      joinForm.reset();
      document.querySelector('#joinModal')?.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Handle Trainer Booking Form Submit
  if (trainerForm) {
    trainerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('🏋️ Your personal training session request is submitted! Coach will contact you within 2 hours.');
      trainerForm.reset();
      document.querySelector('#trainerModal')?.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
}
