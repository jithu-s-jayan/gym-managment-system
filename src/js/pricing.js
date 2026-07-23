export function initPricing() {
  const billingToggle = document.querySelector('#billingToggle');
  const monthlyLabel = document.querySelector('#monthlyLabel');
  const annualLabel = document.querySelector('#annualLabel');
  const priceValues = document.querySelectorAll('.price-val');
  const pricePeriods = document.querySelectorAll('.price-period');
  const planSelectBtns = document.querySelectorAll('.btn-select-plan');
  const paymentModal = document.querySelector('#paymentModal');
  const paymentPlanName = document.querySelector('#paymentPlanName');
  const paymentPlanPrice = document.querySelector('#paymentPlanPrice');

  let isAnnual = false;

  if (billingToggle) {
    billingToggle.addEventListener('click', () => {
      isAnnual = !isAnnual;
      billingToggle.classList.toggle('active', isAnnual);
      monthlyLabel?.classList.toggle('active', !isAnnual);
      annualLabel?.classList.toggle('active', isAnnual);

      priceValues.forEach(el => {
        const monthlyPrice = parseInt(el.getAttribute('data-monthly') || '0', 10);
        const annualPrice = parseInt(el.getAttribute('data-annual') || '0', 10);
        
        if (isAnnual) {
          el.textContent = `${annualPrice.toLocaleString()}`;
        } else {
          el.textContent = `${monthlyPrice.toLocaleString()}`;
        }
      });

      pricePeriods.forEach(el => {
        el.textContent = isAnnual ? '/month (billed annually)' : '/month';
      });
    });
  }

  // Handle plan selection -> Open Payment Gateway Modal
  planSelectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const planName = btn.getAttribute('data-plan') || 'Premium Pass';
      const pricingCard = btn.closest('.pricing-card');
      let planPrice = '₹ 2,499';

      if (pricingCard) {
        const priceVal = pricingCard.querySelector('.price-val')?.textContent || '2,499';
        planPrice = `₹ ${priceVal}`;
      }

      if (paymentPlanName) paymentPlanName.textContent = planName;
      if (paymentPlanPrice) paymentPlanPrice.textContent = planPrice;

      // Also prefill hidden modal form inputs
      const modalPlanSelect = document.querySelector('#modalPlanSelect');
      if (modalPlanSelect) modalPlanSelect.value = planName;

      paymentModal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
}
