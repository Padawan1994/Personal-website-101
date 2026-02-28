/**
 * Rutherford - Personal Website Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% of the element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add 'visible' class to trigger CSS transition
        entry.target.classList.add('visible');
        // Unobserve after animating once to keep it visible
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Select all elements with animation classes
  const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in');
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });

  // Optional: Add simple smooth scrolling for anchor links if needed
  // native scroll-behavior: smooth in CSS handles most of it
});
