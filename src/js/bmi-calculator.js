export function initBMICalculator() {
  const metricTab = document.querySelector('#bmiMetricBtn');
  const imperialTab = document.querySelector('#bmiImperialBtn');
  const metricInputs = document.querySelector('#bmiMetricInputs');
  const imperialInputs = document.querySelector('#bmiImperialInputs');

  const heightCmInput = document.querySelector('#bmiHeightCm');
  const weightKgInput = document.querySelector('#bmiWeightKg');
  const ageInput = document.querySelector('#bmiAge');
  const genderInput = document.querySelector('#bmiGender');
  const activityInput = document.querySelector('#bmiActivity');

  const bmiScoreEl = document.querySelector('#bmiScore');
  const bmiStatusEl = document.querySelector('#bmiStatus');
  const bmiRecTextEl = document.querySelector('#bmiRecText');

  // New Analytics Outputs
  const tdeeValEl = document.querySelector('#tdeeVal');
  const proteinValEl = document.querySelector('#proteinVal');
  const waterValEl = document.querySelector('#waterVal');
  const bodyFatValEl = document.querySelector('#bodyFatVal');

  let currentUnit = 'metric';

  if (metricTab && imperialTab) {
    metricTab.addEventListener('click', () => {
      currentUnit = 'metric';
      metricTab.classList.add('active');
      imperialTab.classList.remove('active');
      metricInputs.style.display = 'block';
      imperialInputs.style.display = 'none';
      calculateAllFitnessMetrics();
    });

    imperialTab.addEventListener('click', () => {
      currentUnit = 'imperial';
      imperialTab.classList.add('active');
      metricTab.classList.remove('active');
      imperialInputs.style.display = 'block';
      metricInputs.style.display = 'none';
      calculateAllFitnessMetrics();
    });
  }

  function calculateAllFitnessMetrics() {
    let heightCm = 175;
    let weightKg = 72;
    const age = parseInt(ageInput?.value || '25', 10);
    const gender = genderInput?.value || 'male';
    const activityMult = parseFloat(activityInput?.value || '1.55');

    if (currentUnit === 'metric') {
      heightCm = parseFloat(heightCmInput?.value || '175');
      weightKg = parseFloat(weightKgInput?.value || '72');
    } else {
      const ft = parseFloat(document.querySelector('#bmiHeightFt')?.value || '5');
      const inc = parseFloat(document.querySelector('#bmiHeightIn')?.value || '9');
      const lbs = parseFloat(document.querySelector('#bmiWeightLbs')?.value || '160');
      heightCm = ((ft * 12) + inc) * 2.54;
      weightKg = lbs * 0.453592;
    }

    if (heightCm > 0 && weightKg > 0) {
      // 1. BMI Calculation
      const heightM = heightCm / 100;
      const bmi = weightKg / (heightM * heightM);
      const roundedBmi = bmi.toFixed(1);

      if (bmiScoreEl) bmiScoreEl.textContent = roundedBmi;

      let status = '';
      let statusColor = '';
      let recText = '';

      if (bmi < 18.5) {
        status = 'Underweight';
        statusColor = '#3b82f6';
        recText = 'Recommended: Muscle Mass Hypertrophy & High Caloric Surplus Plan';
      } else if (bmi >= 18.5 && bmi < 24.9) {
        status = 'Healthy Weight';
        statusColor = '#10b981';
        recText = 'Recommended: Peak Athletic Performance & Athletic Conditioning';
      } else if (bmi >= 25 && bmi < 29.9) {
        status = 'Overweight';
        statusColor = '#f59e0b';
        recText = 'Recommended: High Intensity Fat Shredder & Caloric Deficit Track';
      } else {
        status = 'Obese';
        statusColor = '#ef4444';
        recText = 'Recommended: VIP Personal Coaching & Low-Impact Mobility Protocol';
      }

      if (bmiStatusEl) {
        bmiStatusEl.textContent = status;
        bmiStatusEl.style.color = statusColor;
      }
      if (bmiRecTextEl) bmiRecTextEl.textContent = recText;

      // 2. BMR & TDEE (Mifflin-St Jeor Formula)
      let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
      bmr += (gender === 'male') ? 5 : -161;
      const tdee = Math.round(bmr * activityMult);

      if (tdeeValEl) tdeeValEl.textContent = `${tdee.toLocaleString()} kcal/day`;

      // 3. Protein Target (1.8g - 2.2g per kg for lifting)
      const proteinTarget = Math.round(weightKg * 2.0);
      if (proteinValEl) proteinValEl.textContent = `${proteinTarget}g / day`;

      // 4. Hydration Goal (35ml per kg)
      const waterLiters = (weightKg * 0.035).toFixed(1);
      if (waterValEl) waterValEl.textContent = `${waterLiters} Liters / day`;

      // 5. Estimated Body Fat % (Adult BMI Body Fat Formula)
      let bodyFat = (1.20 * bmi) + (0.23 * age);
      bodyFat -= (gender === 'male') ? 16.2 : 5.4;
      bodyFat = Math.max(5, Math.min(50, bodyFat));
      if (bodyFatValEl) bodyFatValEl.textContent = `~${bodyFat.toFixed(1)}%`;
    }
  }

  const allInputs = [heightCmInput, weightKgInput, ageInput, genderInput, activityInput];
  allInputs.forEach(i => i?.addEventListener('input', calculateAllFitnessMetrics));
  allInputs.forEach(i => i?.addEventListener('change', calculateAllFitnessMetrics));

  document.querySelector('#calcBmiBtn')?.addEventListener('click', calculateAllFitnessMetrics);
  calculateAllFitnessMetrics();
}
