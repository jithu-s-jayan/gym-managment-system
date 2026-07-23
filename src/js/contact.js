export function initContact() {
  const contactForm = document.querySelector('#contactForm');
  const joinForm = document.querySelector('#joinForm');
  const trainerForm = document.querySelector('#trainerForm');
  const paymentForm = document.querySelector('#paymentForm');

  const modalCloses = document.querySelectorAll('.modal-close');
  const modals = document.querySelectorAll('.modal-overlay');

  const confirmationModal = document.querySelector('#confirmationModal');
  const confirmTitleEl = document.querySelector('#confirmTitle');
  const confirmMsgEl = document.querySelector('#confirmMsg');

  // Payment Method Tab Switchers (UPI vs Card vs NetBanking)
  const payMethodTabs = document.querySelectorAll('.pay-tab-btn');
  const payUpiForm = document.querySelector('#payUpiForm');
  const payCardForm = document.querySelector('#payCardForm');

  payMethodTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      payMethodTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const method = tab.getAttribute('data-method');
      if (method === 'upi') {
        if (payUpiForm) payUpiForm.style.display = 'block';
        if (payCardForm) payCardForm.style.display = 'none';
      } else {
        if (payUpiForm) payUpiForm.style.display = 'none';
        if (payCardForm) payCardForm.style.display = 'block';
      }
    });
  });

  // Modal Close Listeners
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

  // Show Success Confirmation Modal with Green Checkmark Animation
  function showConfirmationModal(title, message) {
    modals.forEach(m => m.classList.remove('active'));

    if (confirmTitleEl) confirmTitleEl.textContent = title;
    if (confirmMsgEl) confirmMsgEl.textContent = message;

    confirmationModal?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Handle Payment Form Submission
  if (paymentForm) {
    paymentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = paymentForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.innerHTML = 'Processing Payment...';
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = 'Pay Now & Complete Order';
          submitBtn.disabled = false;
        }
        paymentForm.reset();
        showConfirmationModal(
          '🎉 Payment Successful!',
          'Your APEX ATHLETICS membership pass has been activated. A digital QR access badge has been sent to your WhatsApp & Email!'
        );
      }, 1500);
    });
  }

  // Handle Contact Form Submit
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showConfirmationModal(
        '💬 Message Sent!',
        'Thank you for contacting APEX ATHLETICS Changanassery. Our team will get in touch with you shortly on WhatsApp!'
      );
      contactForm.reset();
    });
  }

  // Handle Join Form Submit
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showConfirmationModal(
        '⚡ Pass Reserved!',
        'Your 3-Day Free Trial Pass has been generated! Show your phone at the front desk in Changanassery to enter.'
      );
      joinForm.reset();
    });
  }

  // Handle Trainer Booking Submit
  if (trainerForm) {
    trainerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showConfirmationModal(
        '🏋️ Trainer Session Booked!',
        'Your 1-on-1 coaching session request is confirmed. Your coach will message you on WhatsApp (+91 81578 76843) to schedule!'
      );
      trainerForm.reset();
    });
  }
}
