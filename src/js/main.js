import '../css/variables.css';
import '../css/base.css';
import '../css/components.css';
import '../css/sections.css';

import { initNavigation } from './navigation.js';
import { initHero } from './hero.js';
import { initBMICalculator } from './bmi-calculator.js';
import { initGallery } from './gallery.js';
import { initPricing } from './pricing.js';
import { initTrainers } from './trainers.js';
import { initContact } from './contact.js';
import { initSchedule } from './schedule.js';
import { initEquipment } from './equipment.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHero();
  initBMICalculator();
  initGallery();
  initPricing();
  initTrainers();
  initContact();
  initSchedule();
  initEquipment();
  initFAQ();
  initScrollReveals();
});

function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

function initScrollReveals() {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));
}
