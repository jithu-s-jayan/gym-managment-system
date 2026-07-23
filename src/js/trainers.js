export function initTrainers() {
  const bookTrainerBtns = document.querySelectorAll('.btn-book-trainer');
  const trainerModal = document.querySelector('#trainerModal');
  const modalTrainerName = document.querySelector('#modalTrainerName');

  bookTrainerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const trainerName = btn.getAttribute('data-trainer');
      if (modalTrainerName && trainerName) {
        modalTrainerName.value = trainerName;
      }
      trainerModal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
}
