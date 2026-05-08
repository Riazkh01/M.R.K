// Initialize AOS
AOS.init({
    duration: 1000,
    once: false,
    mirror: true
});

// Custom Cursor Follower
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Hover effect for links
document.querySelectorAll('a, button').forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2.5)';
        cursor.style.background = 'rgba(0, 102, 204, 0.1)';
    });
    link.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'transparent';
    });
});

// Advanced Counter Logic with Ease-Out
const countTo = (el) => {
    const target = +el.getAttribute('data-target');
    let count = 0;
    const speed = 2000 / target;

    const update = () => {
        count++;
        el.innerText = count;
        if (count < target) setTimeout(update, speed);
    };
    update();
};

// Trigger count when in view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.classList.contains('stat-number')) {
            countTo(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(num => observer.observe(num));