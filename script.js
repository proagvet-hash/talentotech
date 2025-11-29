document.addEventListener('DOMContentLoaded', () => {

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Scroll Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animatedElements = document.querySelectorAll('.info-card, .program-card, .section-title');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Survey Form Handling
    const surveyForm = document.getElementById('surveyForm');
    const feedbackMsg = document.getElementById('survey-feedback');

    if (surveyForm) {
        surveyForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation visual effect
            const btn = surveyForm.querySelector('.submit-btn');

            btn.innerText = '🚀 Enviando...';
            btn.style.backgroundColor = '#fdcb6e';

            setTimeout(() => {
                surveyForm.style.display = 'none';
                feedbackMsg.classList.remove('hidden');
                feedbackMsg.classList.add('bounce-in');

                createConfetti();
            }, 1500);
        });
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    const contactFeedback = document.getElementById('contact-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('.submit-btn');
            const originalText = btn.innerText;
            const formData = new FormData(contactForm);

            // Basic validation for terms
            const terms = contactForm.querySelector('#terms');
            if (terms && !terms.checked) {
                alert('Debes aceptar los términos y condiciones.');
                return;
            }

            btn.innerText = '📨 Enviando inscripción...';
            btn.style.backgroundColor = '#a29bfe';
            btn.disabled = true;

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    contactForm.style.display = 'none';
                    if (contactFeedback) {
                        contactFeedback.classList.remove('hidden');
                        contactFeedback.classList.add('bounce-in');
                    } else {
                        alert('¡Mensaje enviado con éxito!');
                    }
                } else {
                    throw new Error('Error en el envío');
                }
            } catch (error) {
                console.error('Error:', error);
                btn.innerText = '❌ Error. Intenta de nuevo.';
                btn.style.backgroundColor = '#ff7675';
                btn.disabled = false;

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.backgroundColor = '';
                }, 3000);
            }
        });
    }

    // Simple Confetti Effect
    function createConfetti() {
        const colors = ['#ff9a9e', '#a18cd1', '#fbc2eb', '#8fd3f4'];
        const container = document.getElementById('encuesta');

        if (!container) return;

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '0';
            confetti.style.opacity = '0.8';
            confetti.style.transition = 'top 1s ease-out, transform 1s ease-out';

            container.appendChild(confetti);

            // Animate
            setTimeout(() => {
                confetti.style.top = '100%';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
                confetti.style.opacity = '0';
            }, 50);

            // Cleanup
            setTimeout(() => {
                confetti.remove();
            }, 1100);
        }
    }

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'white';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            }
        });
    }
});
