/* ═══════════════════════════════════════════════════
   GOKUL PORTFOLIO — MAIN JAVASCRIPT
   ═══════════════════════════════════════════════════ */

   'use strict';

   // ── Navbar: scroll effect + active link ────────
   (function initNavbar() {
     const navbar = document.getElementById('navbar');
     const navLinks = document.querySelectorAll('.nav-link');
     const sections = document.querySelectorAll('section[id]');
   
     window.addEventListener('scroll', () => {
       // Scrolled style
       if (window.scrollY > 50) {
         navbar.classList.add('scrolled');
       } else {
         navbar.classList.remove('scrolled');
       }
   
       // Active link based on scroll position
       let currentSection = '';
       sections.forEach(section => {
         const sectionTop = section.offsetTop - 100;
         if (window.scrollY >= sectionTop) {
           currentSection = section.getAttribute('id');
         }
       });
   
       navLinks.forEach(link => {
         link.classList.remove('active');
         if (link.getAttribute('href') === `#${currentSection}`) {
           link.classList.add('active');
         }
       });
     }, { passive: true });
   })();
   
   // ── Mobile Menu ─────────────────────────────────
   (function initMobileMenu() {
     const hamburger = document.getElementById('hamburger');
     const navLinks = document.getElementById('navLinks');
     const resumeBtn = document.querySelector('.nav-resume-btn');
   
     if (!hamburger || !navLinks) return;
   
     hamburger.addEventListener('click', () => {
       const open = navLinks.classList.toggle('open');
       hamburger.classList.toggle('active', open);
       if (resumeBtn) resumeBtn.classList.toggle('open', open);
     });
   
     // Close on link click
     navLinks.querySelectorAll('.nav-link').forEach(link => {
       link.addEventListener('click', () => {
         navLinks.classList.remove('open');
         hamburger.classList.remove('active');
         if (resumeBtn) resumeBtn.classList.remove('open');
       });
     });
   })();
   
   // ── Typing Effect for Hero Title ────────────────
   (function initTypingEffect() {
     const el = document.getElementById('typedTitle');
     if (!el) return;
   
     const texts = [
       'Java Backend Developer',
       'REST API Engineer',
       'Problem Solver',
       'DSA Enthusiast',
     ];
   
     let textIndex = 0;
     let charIndex = 0;
     let deleting = false;
     let paused = false;
   
     function type() {
       const currentText = texts[textIndex];
   
       if (!deleting) {
         el.textContent = currentText.slice(0, charIndex + 1);
         charIndex++;
         if (charIndex === currentText.length) {
           paused = true;
           setTimeout(() => { paused = false; deleting = true; type(); }, 2400);
           return;
         }
       } else {
         el.textContent = currentText.slice(0, charIndex - 1);
         charIndex--;
         if (charIndex === 0) {
           deleting = false;
           textIndex = (textIndex + 1) % texts.length;
         }
       }
   
       const speed = deleting ? 50 : 90;
       setTimeout(type, speed);
     }
   
     setTimeout(type, 1200);
   })();
   
   // ── Scroll Reveal ───────────────────────────────
   (function initScrollReveal() {
     const revealEls = document.querySelectorAll(
       '.skill-category, .project-card, .contact-card, .section-header, .about-text, .about-visual, .github-cta-card, .stat-item, .fact-item, .code-card'
     );
   
     // Add classes
     revealEls.forEach((el, i) => {
       if (!el.classList.contains('scroll-reveal') &&
           !el.classList.contains('scroll-reveal-left') &&
           !el.classList.contains('scroll-reveal-right')) {
         el.classList.add('scroll-reveal');
         const delayClass = `delay-${(i % 5) + 1}`;
         el.classList.add(delayClass);
       }
     });
   
     // Also add to section headers
     document.querySelectorAll('.section-header').forEach(el => {
       el.classList.add('scroll-reveal');
     });
   
     const observer = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           entry.target.classList.add('revealed');
         }
       });
     }, {
       threshold: 0.1,
       rootMargin: '0px 0px -60px 0px'
     });
   
     document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-fade, .scroll-scale')
       .forEach(el => observer.observe(el));
   })();
   
   // ── Smooth scroll for all anchor links ──────────
   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
     anchor.addEventListener('click', (e) => {
       const target = document.querySelector(anchor.getAttribute('href'));
       if (target) {
         e.preventDefault();
         target.scrollIntoView({ behavior: 'smooth', block: 'start' });
       }
     });
   });
   
   // ── Page load animation ──────────────────────────
   document.body.classList.add('page-load');
   
   // ── Skill category stagger reveal ───────────────
   (function initSkillStagger() {
     const skillCategories = document.querySelectorAll('.skill-category');
   
     const observer = new IntersectionObserver((entries) => {
       entries.forEach((entry, index) => {
         if (entry.isIntersecting) {
           setTimeout(() => {
             entry.target.style.opacity = '1';
             entry.target.style.transform = 'translateY(0)';
           }, index * 100);
           observer.unobserve(entry.target);
         }
       });
     }, { threshold: 0.1 });
   
     skillCategories.forEach(cat => {
       cat.style.opacity = '0';
       cat.style.transform = 'translateY(24px)';
       cat.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
       observer.observe(cat);
     });
   })();
   
   // ── Project cards stagger ───────────────────────
   (function initProjectStagger() {
     const cards = document.querySelectorAll('.project-card');
   
     const observer = new IntersectionObserver((entries) => {
       entries.forEach((entry, i) => {
         if (entry.isIntersecting) {
           setTimeout(() => {
             entry.target.style.opacity = '1';
             entry.target.style.transform = 'translateY(0)';
           }, i * 140);
           observer.unobserve(entry.target);
         }
       });
     }, { threshold: 0.1 });
   
     cards.forEach(card => {
       card.style.opacity = '0';
       card.style.transform = 'translateY(32px)';
       card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s, box-shadow 0.4s';
       observer.observe(card);
     });
   })();
   
   // ── Contact cards stagger ───────────────────────
   (function initContactStagger() {
     const cards = document.querySelectorAll('.contact-card');
   
     const observer = new IntersectionObserver((entries) => {
       entries.forEach((entry, i) => {
         if (entry.isIntersecting) {
           setTimeout(() => {
             entry.target.style.opacity = '1';
             entry.target.style.transform = 'translateY(0)';
           }, i * 120);
           observer.unobserve(entry.target);
         }
       });
     }, { threshold: 0.1 });
   
     cards.forEach(card => {
       card.style.opacity = '0';
       card.style.transform = 'translateY(20px)';
       card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s, box-shadow 0.3s, transform 0.3s';
       observer.observe(card);
     });
   })();
   
   // ── Tilt effect on project cards ────────────────
   (function initTilt() {
     const cards = document.querySelectorAll('.project-card');
   
     cards.forEach(card => {
       card.addEventListener('mousemove', (e) => {
         const rect = card.getBoundingClientRect();
         const x = e.clientX - rect.left;
         const y = e.clientY - rect.top;
         const centerX = rect.width / 2;
         const centerY = rect.height / 2;
         const rotateX = ((y - centerY) / centerY) * -4;
         const rotateY = ((x - centerX) / centerX) * 4;
         card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
       });
   
       card.addEventListener('mouseleave', () => {
         card.style.transform = '';
         card.style.transition = 'transform 0.5s ease, border-color 0.3s, box-shadow 0.4s, opacity 0.6s';
       });
   
       card.addEventListener('mouseenter', () => {
         card.style.transition = 'transform 0.1s, border-color 0.3s, box-shadow 0.4s';
       });
     });
   })();
   
   // ── About section code card animations ──────────
   (function initCodeCardHighlight() {
     const codeCard = document.querySelector('.code-card');
     if (!codeCard) return;
   
     const observer = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           codeCard.style.opacity = '0';
           codeCard.style.transform = 'translateX(30px)';
           codeCard.style.transition = 'opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s';
   
           setTimeout(() => {
             codeCard.style.opacity = '1';
             codeCard.style.transform = 'translateX(0)';
           }, 100);
           observer.unobserve(codeCard);
         }
       });
     }, { threshold: 0.2 });
   
     observer.observe(codeCard);
   })();
   
   // ── GitHub CTA card reveal ───────────────────────
   (function initGithubCTA() {
     const card = document.querySelector('.github-cta-card');
     if (!card) return;
   
     const observer = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           card.style.opacity = '0';
           card.style.transform = 'scale(0.97)';
           card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
           setTimeout(() => {
             card.style.opacity = '1';
             card.style.transform = 'scale(1)';
           }, 100);
           observer.unobserve(card);
         }
       });
     }, { threshold: 0.2 });
   
     observer.observe(card);
   })();
   
   // ── Console easter egg ───────────────────────────
   console.log(`%c
    ██████╗  ██████╗ ██╗  ██╗██╗   ██╗██╗
   ██╔════╝ ██╔═══██╗██║ ██╔╝██║   ██║██║
   ██║  ███╗██║   ██║█████╔╝ ██║   ██║██║
   ██║   ██║██║   ██║██╔═██╗ ██║   ██║██║
   ╚██████╔╝╚██████╔╝██║  ██╗╚██████╔╝███████╗
    ╚═════╝  ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝
   `, 'color: #00e5ff; font-family: monospace;');
   
   console.log('%c👋 Hey there, fellow developer!', 'color: #00e5ff; font-size: 14px; font-weight: bold;');
   console.log('%cThanks for checking out my portfolio source!', 'color: #7a8899; font-size: 12px;');
   console.log('%c📧 gokuls2k01@gmail.com', 'color: #39ff14; font-size: 12px;');
   