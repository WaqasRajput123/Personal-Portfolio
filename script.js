'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // ── Init Lucide Icons ──
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // ── Footer Year ──
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ── Navbar scroll behaviour ──
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ── Smooth scroll (nav links) ──
    const scrollTo = (targetId) => {
        const target = document.querySelector(targetId);
        if (target) {
            const offset = navbar.offsetHeight + 8;
            const y = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const href = anchor.getAttribute('href');
            scrollTo(href);
            // Close mobile menu if open
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // ── Mobile Menu ──
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = !mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden', isOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    // ── Typewriter Effect ──
    const roles = [
        'MERN Stack Developer',
        'React Frontend Dev',
        'Node.js Backend Dev',
        'Graphic Designer',
        'Certified Freelancer',
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeEl = document.getElementById('typewriter');

    const typewrite = () => {
        if (!typeEl) return;
        const current = roles[roleIndex];
        if (isDeleting) {
            typeEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typeEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }
        let delay = isDeleting ? 50 : 90;
        if (!isDeleting && charIndex === current.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 400;
        }
        setTimeout(typewrite, delay);
    };
    setTimeout(typewrite, 600);

    // ── Scroll-to-Top Button ──
    const scrollBtn = document.getElementById('scrollToTopBtn');
    window.addEventListener('scroll', () => {
        scrollBtn.classList.toggle('hidden', window.scrollY <= 400);
    }, { passive: true });
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ── Contact Form Validation ──
    const sanitize = (str) => {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    };

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const setFieldState = (id, valid, errorId, errorMsg) => {
        const field = document.getElementById(id);
        const errorEl = document.getElementById(errorId);
        if (!field || !errorEl) return;
        if (valid) {
            field.classList.remove('error');
            errorEl.classList.add('hidden');
        } else {
            field.classList.add('error');
            errorEl.textContent = errorMsg;
            errorEl.classList.remove('hidden');
        }
        return valid;
    };

    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');

    submitBtn?.addEventListener('click', () => {
        const name = sanitize(document.getElementById('name')?.value.trim() || '');
        const email = sanitize(document.getElementById('email')?.value.trim() || '');
        const subject = sanitize(document.getElementById('subject')?.value.trim() || '');
        const message = sanitize(document.getElementById('message')?.value.trim() || '');

        const v1 = setFieldState('name', name.length > 0, 'nameError', 'Name is required.');
        const v2 = setFieldState('email', validateEmail(email), 'emailError', 'A valid email address is required.');
        const v3 = setFieldState('subject', subject.length > 0, 'subjectError', 'Subject is required.');
        const v4 = setFieldState('message', message.length >= 10, 'messageError', 'Message must be at least 10 characters.');

        formSuccess.classList.add('hidden');
        formError.classList.add('hidden');

        if (v1 && v2 && v3 && v4) {
            // Build mailto link (no backend needed for static site)
            const mailtoLink = `mailto:wp8546582@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
            window.location.href = mailtoLink;
            formSuccess.classList.remove('hidden');
            // Reset fields
            ['name', 'email', 'subject', 'message'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
        } else {
            formError.classList.remove('hidden');
        }
    });

    // ── Scroll-reveal animation ──
    const revealEls = document.querySelectorAll('.project-card, .service-card, .skill-card, .contact-info-card');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealEls.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }

});
