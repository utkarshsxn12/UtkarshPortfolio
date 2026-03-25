document.addEventListener("DOMContentLoaded", () => {
    // Current Year in Footer
    document.getElementById("current-year").textContent = new Date().getFullYear();

    // Mobile Menu Toggle
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // Sticky Navbar Styling on Scroll
    const header = document.querySelector(".header");
    const backToTop = document.querySelector(".back-to-top");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
            backToTop.classList.add("show");
        } else {
            header.classList.remove("scrolled");
            backToTop.classList.remove("show");
        }
    });

    // Typing Effect
    const typingText = document.querySelector(".typing-text");
    const textArray = ["Intelligent Applications.", "Robust Backend Systems.", "Data-Driven Solutions."];
    let textIndex = 0;
    let charIndex = 0;

    function type() {
        if (!typingText) return;
        if (charIndex < textArray[textIndex].length) {
            typingText.textContent += textArray[textIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        } else {
            setTimeout(erase, 2000); // Pause before erasing
        }
    }

    function erase() {
        if (!typingText) return;
        if (charIndex > 0) {
            typingText.textContent = textArray[textIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50);
        } else {
            textIndex++;
            if (textIndex >= textArray.length) textIndex = 0;
            setTimeout(type, 500); // Pause before typing next
        }
    }

    // Start typing effect
    if (typingText) {
        setTimeout(type, 1000);
    }

    // Scroll Fade-in Animation using IntersectionObserver
    const faders = document.querySelectorAll(".fade-in");
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("appear");
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Active Navbar Link Highlight
    const sections = document.querySelectorAll("section[id]");
    
    window.addEventListener("scroll", () => {
        let current = "";
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    // Certificate Modal Logic
    const certCards = document.querySelectorAll('.cert-card');
    const certModal = document.getElementById('cert-modal');
    const certModalIframe = document.getElementById('cert-modal-iframe');
    const certModalClose = document.querySelector('.cert-modal-close');

    if (certCards && certModal && certModalIframe && certModalClose) {
        // Open modal on card click
        certCards.forEach(card => {
            card.addEventListener('click', () => {
                const iframe = card.querySelector('.cert-pdf');
                if (iframe) {
                    // Extract src and remove restrictive viewing parameters for full view
                    let src = iframe.getAttribute('src');
                    if (src.includes('#')) { // Keep the PDF path but remove the hash constraints
                        src = src.split('#')[0];
                    }
                    certModalIframe.src = src;
                    
                    // Show modal
                    certModal.style.display = 'flex';
                    setTimeout(() => certModal.classList.add('show'), 10);
                    document.body.style.overflow = 'hidden'; // Stop background scrolling
                }
            });
        });

        // Close modal function
        const closeModal = () => {
            certModal.classList.remove('show');
            setTimeout(() => {
                certModal.style.display = 'none';
                certModalIframe.src = ''; // Clear source to stop playback/rendering
                document.body.style.overflow = ''; // Restore scrolling
            }, 300);
        };

        // Close when clicking X
        certModalClose.addEventListener('click', closeModal);

        // Close when clicking outside the content
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) {
                closeModal();
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && certModal.classList.contains('show')) {
                closeModal();
            }
        });
    }

    // --- Dark/Light Theme Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
    
    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', targetTheme);
            localStorage.setItem('theme', targetTheme);
            
            if (themeIcon) {
                if (targetTheme === 'dark') {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                } else {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                }
            }
        });
    }
});
