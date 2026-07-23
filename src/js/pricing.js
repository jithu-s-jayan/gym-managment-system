export function initPricing() {
  const billingToggle = document.querySelector('#billingToggle');
  const monthlyLabel = document.querySelector('#monthlyLabel');
  const annualLabel = document.querySelector('#annualLabel');
  const priceValues = document.querySelectorAll('.price-val');
  const pricePeriods = document.querySelectorAll('.price-period');
  const planSelectBtns = document.querySelectorAll('.btn-select-plan');
  const joinModal = document.querySelector('#joinModal');
  const planSelectInput = document.querySelector('#modalPlanSelect');

  let isAnnual = false;

  if (billingToggle) {
    billingToggle.addEventListener('click', () => {
      isAnnual = !isAnnual;
      billingToggle.classList.toggle('active', isAnnual);
      monthlyLabel?.classList.toggle('active', !isAnnual);
      annualLabel?.classList.toggle('active', isAnnual);

      priceValues.forEach(el => {
        const monthlyPrice = parseFloat(el.getAttribute('data-monthly') || '0');
        const annualPrice = parseFloat(el.getAttribute('data-annual') || '0');
        
        if (isAnnual) {
          el.textContent = `${annualPrice}`;
        } else {
          el.textContent = `${monthlyPrice}`;
        }
      });

      pricePeriods.forEach(el => {
        el.textContent = isAnnual ? '/month (billed annually)' : '/month';
      });
    });
  }

  // Handle plan select triggers
  planSelectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const planName = btn.getAttribute('data-plan');
      if (planSelectInput && planName) {
        planSelectInput.value = planName;
      }
      joinModal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
}
