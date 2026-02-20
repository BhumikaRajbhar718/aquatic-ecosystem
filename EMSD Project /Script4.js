const spawnBubble = () => {
    const container = document.getElementById('bubble-container');
    const bubble = document.createElement('div');
    const size = (Math.random() * (window.innerWidth < 768 ? 15 : 30) + 10) + 'px';
    
    bubble.className = 'bubble';
    bubble.style.width = size;
    bubble.style.height = size;
    bubble.style.left = Math.random() * 95 + '%';
    
    const duration = Math.random() * 5 + 5;
    bubble.style.animationDuration = duration + 's';
    
    container.appendChild(bubble);
    setTimeout(() => bubble.remove(), duration * 1000);
}
setInterval(spawnBubble, window.innerWidth < 768 ? 1000 : 500);

// Robust Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');

const toggleMenu = () => {
    mobileMenu.classList.toggle('active');
    menuIcon.classList.toggle('fa-bars');
    menuIcon.classList.toggle('fa-times');
    // Prevent body scrolling when menu is open
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
};

menuBtn.addEventListener('click', toggleMenu);

// Close menu when clicking links
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        toggleMenu();
        const target = document.querySelector(link.getAttribute('href'));
        window.scrollTo({ top: target.offsetTop - 60, behavior: 'smooth' });
    });
});

// Smooth Scroll for Desktop
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
});


// Fade animation on scroll
const observer = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("animate-fadeIn");
}
});
});

document.querySelectorAll("section, .glass-card").forEach(el=>{
observer.observe(el);
});
