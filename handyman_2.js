// Chat button functionality
document.getElementById('chat-btn').addEventListener('click', function() {
  alert('Opening chat support. This would connect to your chat service!');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Optional: Add animation on page load
window.addEventListener('load', function() {
  const hero = document.querySelector('.hero');
  hero.style.opacity = '0';
  hero.style.animation = 'fadeIn 0.8s ease-out forwards';
});

// Animation keyframes (add to CSS or keep in JS)
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);
