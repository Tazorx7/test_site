(function() {
  const slidesWrapper = document.getElementById('slides-wrapper');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const progress = document.getElementById('slide-progress');

  let currentSlide = 0;
  const totalSlides = slides.length;

  function updateSlide() {
    slidesWrapper.style.transform = `translateY(-${currentSlide * 100}%)`;
    progress.style.width = `${((currentSlide + 1) / totalSlides) * 100}%`;

    prevBtn.classList.toggle('hidden', currentSlide === 0);
    nextBtn.classList.toggle('hidden', currentSlide === totalSlides - 1);
  }

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;
    updateSlide();
  }

  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') goToSlide(currentSlide - 1);
    if (e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault();
      goToSlide(currentSlide + 1);
    }
    if (e.key === 'Home') goToSlide(0);
    if (e.key === 'End') goToSlide(totalSlides - 1);
  });

  let touchStartY = 0;
  let touchEndY = 0;

  document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    const diff = touchStartY - touchEndY;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
  }, { passive: true });

  updateSlide();
})();
