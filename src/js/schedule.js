export function initSchedule() {
  const dayBtns = document.querySelectorAll('.schedule-day-btn');
  const scheduleRows = document.querySelectorAll('.schedule-row');

  dayBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dayBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedDay = btn.getAttribute('data-day');

      scheduleRows.forEach(row => {
        const rowDay = row.getAttribute('data-day');
        if (selectedDay === 'all' || rowDay === selectedDay) {
          row.style.display = 'grid';
          row.style.animation = 'fadeIn 0.3s ease';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
}
