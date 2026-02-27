import './style.css';
import { App } from './App.js';

const rootDiv = document.querySelector('#root');
rootDiv.innerHTML = App();

function initNavigation() {
  const navbar = document.querySelector('.glass-navbar');

  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(255, 255, 255, 0.85)';
      navbar.style.boxShadow = '0 10px 40px rgba(160, 175, 210, 0.3)';
    } else {
      navbar.style.background = 'rgba(255, 255, 255, 0.75)';
      navbar.style.boxShadow = '0 8px 32px rgba(160, 175, 210, 0.15)';
    }
  });

  const navLinks = document.querySelectorAll('.nav-links a, .footer-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').substring(1);
      if (!targetId) return;

      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        e.preventDefault();
        window.scrollTo({
          top: targetSection.offsetTop - 120,
          behavior: 'smooth'
        });
      }
    });
  });
}

function initScrollAnimations() {
  const animateElements = document.querySelectorAll('.glass-card, .feature-tile');

  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  animateElements.forEach(el => observer.observe(el));
}

function initForms() {
  const form = document.getElementById('feedbackForm');
  const successMsg = document.getElementById('feedbackSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.style.display = 'none';
      successMsg.style.display = 'block';
      setTimeout(() => {
        form.reset();
        form.style.display = 'block';
        successMsg.style.display = 'none';
      }, 3000);
    });
  }
}

initNavigation();
initScrollAnimations();
initForms();