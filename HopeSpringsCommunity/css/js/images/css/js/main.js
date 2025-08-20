/*
main.js - Navigation + Enquiry form validation
*/

// Mobile nav toggle (accessible)
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');

if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
        const open = primaryNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(open));
    });
}

// Enquiry form validation + fake submit (stores to localStorage)
const form = document.getElementById('enquiry-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = document.getElementById('form-status');
        const data = new FormData(form);

        const name = (data.get('name') || '').toString().trim();
        const email = (data.get('email') || '').toString().trim();
        const interest = (data.get('interested') || '').toString();

        if (!name || !email || !interest) {
            status.textContent = 'Please fill in all required fields (marked with *).';
            status.style.color = '#b91c1c';
            return;
        }

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!emailOk) {
            status.textContent = 'Please enter a valid email address.';
            status.style.color = '#b91c1c';
            return;
        }

        const payload = Object.fromEntries(data.entries());
        localStorage.setItem('hsc:lastEnquiry', JSON.stringify(payload));
        status.textContent = 'Thanks! Your enquiry has been recorded.We will reply within 2 business days.';
        status.style.color = '#065f46';
        form.requestFullscreen();
    });
    }
