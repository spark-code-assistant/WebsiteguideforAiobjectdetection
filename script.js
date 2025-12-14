// ===== THEME TOGGLE =====
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    const themeIcon = document.querySelector('.theme-icon');
    themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
}

// Load saved theme on page load
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const themeIcon = document.querySelector('.theme-icon');
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

// ===== FLOATING TEXT ANIMATION - FIXED =====
function createFloatingText() {
    const texts = [
        { text: 'munni', className: 'float-munni' },
        { text: 'aaravinipatinipini', className: 'float-aarav' },
        { text: 'divider', className: 'float-divider' },
        { text: 'divinder bhai ham se na miloge', className: 'float-divinder-bhai' },
        { text: 'munni', className: 'float-munni-2' }
    ];
    
    texts.forEach((item, index) => {
        const element = document.createElement('div');
        element.className = `floating-text ${item.className}`;
        element.textContent = item.text;
        element.style.position = 'fixed';
        element.style.pointerEvents = 'none';
        element.style.zIndex = '-1';
        document.body.appendChild(element);
        
        // Force animation to start
        void element.offsetWidth; // Trigger reflow
    });
}

// ===== SMOOTH SCROLL =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== TAB SWITCHING FOR GUIDE =====
function openTab(e, tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to clicked button
    if (e && e.target) {
        e.target.classList.add('active');
    }
}

// ===== HAMBURGER MENU TOGGLE =====
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when link is clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// ===== CHECKBOX HANDLING =====
function setupCheckboxes() {
    const checkboxes = document.querySelectorAll('.checklist input');
    checkboxes.forEach(checkbox => {
        // Load saved state
        const savedState = localStorage.getItem(`checkbox-${checkbox.parentElement.textContent}`);
        if (savedState === 'true') {
            checkbox.checked = true;
            checkbox.parentElement.style.opacity = '0.6';
            checkbox.parentElement.style.textDecoration = 'line-through';
        }

        // Save state on change
        checkbox.addEventListener('change', (e) => {
            const label = e.target.parentElement;
            localStorage.setItem(`checkbox-${label.textContent}`, e.target.checked);
            
            if (e.target.checked) {
                label.style.opacity = '0.6';
                label.style.textDecoration = 'line-through';
            } else {
                label.style.opacity = '1';
                label.style.textDecoration = 'none';
            }
        });
    });
}

// ===== NAVBAR ACTIVE LINK TRACKING =====
function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🎥 ESP32-CAM Website Loaded', 'font-size: 18px; color: #ff006e; text-shadow: 0 0 10px #00d4ff;');
    console.log('%cMade with ❤️ by Atharv', 'font-size: 14px; color: #39ff14;');
    
    // Load theme from saved preference
    loadTheme();
    
    // Create floating text
    createFloatingText();
    
    // Setup mobile menu
    setupMobileMenu();

    // Set initial active tabs
    const firstTabContent = document.getElementById('phase1');
    const firstTabButton = document.querySelector('.tab-btn');
    if (firstTabContent && firstTabButton) {
        firstTabContent.classList.add('active');
        firstTabButton.classList.add('active');
    }

    // Setup checkboxes
    setupCheckboxes();
    
    // Update active nav link on scroll
    updateActiveNavLink();
});

// ===== SMOOTH LINK NAVIGATION =====
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').slice(1);
        scrollToSection(targetId);
    }
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Escape to close mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }
});