document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            // Simplify mobile menu for this demo - just toggle class if we had css for it
            // or alert for now since we didn't add the specific mobile menu css class logic in style.css yet
            // Let's add a simple inline style toggle for the demo
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#121212';
                navLinks.style.padding = '20px';
                navLinks.style.borderBottom = '1px solid #333';
            }
        });
    }

    // Currency Toggle
    const usdBtn = document.getElementById('usd-btn');
    const eurBtn = document.getElementById('eur-btn');
    const usdPrices = document.querySelectorAll('.price-usd');
    const eurPrices = document.querySelectorAll('.price-eur');

    function toggleCurrency(currency) {
        if (currency === 'EUR') {
            usdBtn.classList.remove('active');
            eurBtn.classList.add('active');
            usdPrices.forEach(el => el.classList.add('hidden'));
            eurPrices.forEach(el => el.classList.remove('hidden'));
        } else {
            eurBtn.classList.remove('active');
            usdBtn.classList.add('active');
            eurPrices.forEach(el => el.classList.add('hidden'));
            usdPrices.forEach(el => el.classList.remove('hidden'));
        }
    }

    usdBtn.addEventListener('click', () => toggleCurrency('USD'));
    eurBtn.addEventListener('click', () => toggleCurrency('EUR'));

    // Sound Player (Simulation)
    const playButtons = document.querySelectorAll('.play-sound');

    playButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card click
            const btnIcon = btn.querySelector('i');
            const originalText = btn.innerHTML;

            if (btn.classList.contains('playing')) {
                // Stop
                btn.classList.remove('playing');
                btnIcon.className = 'fas fa-play';
                btn.innerHTML = '<i class="fas fa-play"></i> HEAR IT';
            } else {
                // Reset all other buttons
                playButtons.forEach(b => {
                    b.classList.remove('playing');
                    b.innerHTML = '<i class="fas fa-play"></i> HEAR IT';
                });

                // Play this one
                btn.classList.add('playing');
                btn.innerHTML = '<i class="fas fa-volume-up"></i> PLAYING...';

                // Simulate audio playing end after 3 seconds
                setTimeout(() => {
                    btn.classList.remove('playing');
                    btn.innerHTML = '<i class="fas fa-play"></i> HEAR IT';
                }, 3000);
            }
        });
    });

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (window.innerWidth <= 768 && navLinks.style.display === 'flex') {
                    navLinks.style.display = 'none';
                }
            }
        });
    });

    // Animate on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation class to sections
    document.querySelectorAll('.product-card, .story-image, .contact-wrapper').forEach(el => {
        el.style.opacity = '0';
        el.classList.add('fade-up'); // Re-using the keyframe logic but triggering via observer
        observer.observe(el);
    });
});
