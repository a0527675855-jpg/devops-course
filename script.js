// Matrix portfolio business logic

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeSearch();
    initializeScrollIndicator();
    typewriterEffect();
});

// Typewriter effect for the main title
function typewriterEffect() {
    const titleElement = document.querySelector('header h1');
    if (!titleElement) return;
    
    const text = titleElement.innerText;
    titleElement.innerText = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            titleElement.innerText += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }
    
    type();
}

// Fade in animations for sections
function initializeAnimations() {
    const sections = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
                observer.unobserve(entry.target);
            }
        });
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Search/Filter functionality
function initializeSearch() {
    // Create search boxes for skills and projects
    addSearchToSection('Skills', '.skills-grid', '.skill-category');
    addSearchToSection('Projects', '.section:has(> h2:contains("Projects"))', '.project');
}

function addSearchToSection(title, sectionSelector, itemSelector) {
    const sections = document.querySelectorAll(sectionSelector);
    
    sections.forEach(section => {
        const heading = section.querySelector('h2');
        if (heading && heading.innerText.includes(title)) {
            const searchBox = document.createElement('div');
            searchBox.className = 'search-box';
            searchBox.innerHTML = `<input type="text" placeholder="Search ${title.toLowerCase()}..." id="search-${title.toLowerCase()}">`;
            
            heading.parentNode.insertBefore(searchBox, heading.nextSibling);
            
            const searchInput = searchBox.querySelector('input');
            const items = section.querySelectorAll(itemSelector);
            
            searchInput.addEventListener('keyup', function() {
                filterItems(items, this.value);
            });
        }
    });
}

function filterItems(items, searchTerm) {
    const term = searchTerm.toLowerCase();
    
    items.forEach(item => {
        const text = item.innerText.toLowerCase();
        if (text.includes(term)) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// Scroll indicator for navigation
function initializeScrollIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'scroll-indicator';
    indicator.innerHTML = '⬇';
    indicator.title = 'Scroll down for more';
    document.body.appendChild(indicator);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            indicator.style.display = 'none';
        } else {
            indicator.style.display = 'block';
        }
    });
    
    indicator.addEventListener('click', function() {
        window.scrollBy({ top: 300, behavior: 'smooth' });
    });
}

// Email click handler with confirmation
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.href.includes('mailto:')) {
        const email = e.target.href.replace('mailto:', '');
        console.log('Email contact:', email);
        showMatrixNotification(`Opening email client: ${email}`);
    }
});

// Matrix-style notification system
function showMatrixNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #001a00;
        border: 2px solid #00ff00;
        color: #00ff00;
        padding: 15px 20px;
        font-family: 'Courier New', monospace;
        box-shadow: 0 0 20px #00ff00;
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;
    notification.innerText = `[ ${message} ]`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add custom animations to CSS
const style = document.createElement('style');
style.innerText = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Track page analytics (simple implementation)
function trackPageView() {
    const analytics = {
        timestamp: new Date().toISOString(),
        url: window.location.href,
        userAgent: navigator.userAgent
    };
    console.log('Page view tracked:', analytics);
}

// Call analytics on page load
trackPageView();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Console art on load
console.log(`
    ███╗   ███╗ █████╗ ████████╗██████╗ ██╗██╗  ██╗
    ████╗ ████║██╔══██╗╚══██╔══╝██╔══██╗██║╚██╗██╔╝
    ██╔████╔██║███████║   ██║   ██████╔╝██║ ╚███╔╝ 
    ██║╚██╔╝██║██╔══██║   ██║   ██╔══██╗██║ ██╔██╗ 
    ██║ ╚═╝ ██║██║  ██║   ██║   ██║  ██║██║██╔╝ ██╗
    ╚═╝     ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝
    
    Welcome to Lirone Fitoussi's DevOps Portfolio
    All systems operational...
`);

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showMatrixNotification,
        filterItems,
        trackPageView
    };
}
