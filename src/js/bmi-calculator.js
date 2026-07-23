export function initBMICalculator() {
  const metricTab = document.querySelector('#bmiMetricBtn');
  const imperialTab = document.querySelector('#bmiImperialBtn');
  const metricInputs = document.querySelector('#bmiMetricInputs');
  const imperialInputs = document.querySelector('#bmiImperialInputs');
  const calcBtn = document.querySelector('#calcBmiBtn');

  const heightCmInput = document.querySelector('#bmiHeightCm');
  const weightKgInput = document.querySelector('#bmiWeightKg');
  const heightFtInput = document.querySelector('#bmiHeightFt');
  const heightInInput = document.querySelector('#bmiHeightIn');
  const weightLbsInput = document.querySelector('#bmiWeightLbs');

  const bmiScoreEl = document.querySelector('#bmiScore');
  const bmiStatusEl = document.querySelector('#bmiStatus');
  const bmiRecTextEl = document.querySelector('#bmiRecText');

  let currentUnit = 'metric';

  if (metricTab && imperialTab) {
    metricTab.addEventListener('click', () => {
      currentUnit = 'metric';
      metricTab.classList.add('active');
      imperialTab.classList.remove('active');
      metricInputs.style.display = 'block';
      imperialInputs.style.display = 'none';
      calculateBMI();
    });

    imperialTab.addEventListener('click', () => {
      currentUnit = 'imperial';
      imperialTab.classList.add('active');
      metricTab.classList.remove('active');
      imperialInputs.style.display = 'block';
      metricInputs.style.display = 'none';
      calculateBMI();
    });
  }

  function calculateBMI() {
    let heightM = 0;
    let weightKg = 0;

    if (currentUnit === 'metric') {
      const cm = parseFloat(heightCmInput?.value || '0');
      const kg = parseFloat(weightKgInput?.value || '0');
      if (cm > 0 && kg > 0) {
        heightM = cm / 100;
        weightKg = kg;
      }
    } else {
      const ft = parseFloat(heightFtInput?.value || '0');
      const inc = parseFloat(heightInInput?.value || '0');
      const lbs = parseFloat(weightLbsInput?.value || '0');
      if ((ft > 0 || inc > 0) && lbs > 0) {
        const totalInches = (ft * 12) + inc;
        heightM = totalInches * 0.0254;
        weightKg = lbs * 0.453592;
      }
    }

    if (heightM > 0 && weightKg > 0) {
      const bmi = weightKg / (heightM * heightM);
      const roundedBmi = bmi.toFixed(1);

      if (bmiScoreEl) bmiScoreEl.textContent = roundedBmi;

      let status = '';
      let statusColor = '';
      let recText = '';

      if (bmi < 18.5) {
        status = 'Underweight';
        statusColor = '#3b82f6';
        recText = 'Recommended: Muscle Hypertrophy & High-Protein Nutrition Plan';
      } else if (bmi >= 18.5 && bmi < 24.9) {
        status = 'Healthy Weight';
        statusColor = '#10b981';
        recText = 'Recommended: Functional Strength & Peak Athletic Performance Plan';
      } else if (bmi >= 25 && bmi < 29.9) {
        status = 'Overweight';
        statusColor = '#f59e0b';
        recText = 'Recommended: High Intensity Cardio Burn & Caloric Deficit Conditioning';
      } else {
        status = 'Obese';
        statusColor = '#ef4444';
        recText = 'Recommended: VIP Personal Coaching & Low-Impact Mobility Protocol';
      }

      if (bmiStatusEl) {
        bmiStatusEl.textContent = status;
        bmiStatusEl.style.color = statusColor;
      }

      if (bmiRecTextEl) {
        bmiRecTextEl.textContent = recText;
      }
    }
  }

  if (calcBtn) {
    calcBtn.addEventListener('click', calculateBMI);
  }

  // Real-time calculation on input change
  const inputs = [heightCmInput, weightKgInput, heightFtInput, heightInInput, weightLbsInput];
  inputs.forEach(input => {
    input?.addEventListener('input', calculateBMI);
  });

  // Initial calculation
  calculateBMI();
}
