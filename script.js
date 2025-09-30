document.addEventListener('DOMContentLoaded', () => {
  const panels = document.querySelectorAll('.panel');
  const sections = document.querySelectorAll('.section');
  const backToTopBtn = document.querySelector('.back-to-top');

  panels.forEach(panel => {
    panel.addEventListener('click', () => {
      const targetId = panel.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      
      panels.forEach(p => p.classList.remove('active'));
      panel.classList.add('active');
      
      if (targetSection) {
        targetSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          const id = entry.target.getAttribute('id');
          panels.forEach(panel => {
            if (panel.getAttribute('data-target') === id) {
              panels.forEach(p => p.classList.remove('active'));
              panel.classList.add('active');
            }
          });
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '-50px 0px -50px 0px'
    }
  );

  sections.forEach(section => {
    observer.observe(section);
  });
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
    
    const scrolled = window.pageYOffset;
    const diagonalLines = document.querySelectorAll('.diagonal-lines');
    diagonalLines.forEach(line => {
      line.style.transform = `translateY(${scrolled * 0.2}px)`;
    });
  });
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  const photo = document.querySelector('.photo');
  if (photo) {
    photo.addEventListener('mouseenter', () => {
      photo.style.transform = 'scale(1.08) rotate(2deg)';
    });
    
    photo.addEventListener('mouseleave', () => {
      photo.style.transform = 'scale(1) rotate(0deg)';
    });
  }
});