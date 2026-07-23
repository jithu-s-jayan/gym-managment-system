export function initEquipment() {
  const equipmentCards = document.querySelectorAll('.equipment-card');
  const equipmentModal = document.querySelector('#equipmentModal');
  const eqImg = document.querySelector('#eqModalImg');
  const eqTitle = document.querySelector('#eqModalTitle');
  const eqTag = document.querySelector('#eqModalTag');
  const eqDesc = document.querySelector('#eqModalDesc');
  const eqMuscles = document.querySelector('#eqModalMuscles');
  const eqBrand = document.querySelector('#eqModalBrand');

  equipmentCards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img')?.src || '';
      const title = card.querySelector('.equipment-name')?.textContent || '';
      const tag = card.querySelector('.equipment-tag')?.textContent || '';
      const desc = card.querySelector('.equipment-desc')?.textContent || '';
      const muscles = card.getAttribute('data-muscles') || 'Full Body';
      const brand = card.getAttribute('data-brand') || 'Technogym / Hammer Strength';

      if (eqImg) eqImg.src = img;
      if (eqTitle) eqTitle.textContent = title;
      if (eqTag) eqTag.textContent = tag;
      if (eqDesc) eqDesc.textContent = desc;
      if (eqMuscles) eqMuscles.textContent = muscles;
      if (eqBrand) eqBrand.textContent = brand;

      equipmentModal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
}
