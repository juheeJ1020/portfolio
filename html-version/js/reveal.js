// 스크롤하면 프레임이 하나씩 나타나는 애니메이션
(function () {
  // 움직임 줄이기를 설정했거나 지원하지 않는 브라우저에서는 그냥 모두 보여줍니다.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  // 하나씩 나타날 프레임
  const frames = [
    '.cover-text',
    '.intro > div:first-child',
    '.section-head',
    '.card-text',
    '.card-media',
    '.page-head',
    '.filter-bar',
    '.project-head > div',
    '.project-cover',
    '.prose > *',
    '.about-intro',
    '.about-section',
    '.contact > *',
    '.next-project',
    '.closing-inner',
  ];

  // 묶음 안에서 순서대로 조금씩 늦게 나타날 프레임
  const groups = ['.intro-images > img', '.stats-inner > p', '.project-meta > div'];

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // 이미 지나간 위치(뒤로 가기로 돌아온 경우 등)의 프레임도 함께 보여줍니다.
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  function watch(element) {
    element.classList.add('reveal');
    observer.observe(element);
  }

  document.querySelectorAll(frames.join(',')).forEach(watch);

  for (const selector of groups) {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.setProperty('--reveal-order', index);
      watch(element);
    });
  }
})();
