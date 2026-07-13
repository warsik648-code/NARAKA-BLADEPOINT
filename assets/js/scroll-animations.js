/**
 * Scroll animations — parallax hero, ember particles, reveal on scroll
 */
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* ─── Ember particles ─── */
  function initEmbers(container) {
    if (!container || prefersReduced) return
    const count = window.innerWidth < 768 ? 18 : 36
    for (let i = 0; i < count; i++) {
      const ember = document.createElement('span')
      ember.className = 'ember-particle'
      ember.style.cssText = `
        left: ${Math.random() * 100}%;
        animation-duration: ${4 + Math.random() * 8}s;
        animation-delay: ${Math.random() * 6}s;
        opacity: ${0.15 + Math.random() * 0.45};
        width: ${2 + Math.random() * 3}px;
        height: ${2 + Math.random() * 3}px;
      `
      container.appendChild(ember)
    }
  }

  document.querySelectorAll('[data-embers]').forEach(initEmbers)

  /* ─── Scroll reveal ─── */
  if (!prefersReduced) {
    const revealEls = document.querySelectorAll('.scroll-reveal, .feature-card, .hero-card, .status-card')
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    revealEls.forEach((el, i) => {
      if (!el.classList.contains('scroll-reveal')) el.classList.add('scroll-reveal')
      el.style.setProperty('--reveal-delay', `${Math.min(i % 6, 5) * 0.08}s`)
      revealObs.observe(el)
    })
  } else {
    document.querySelectorAll('.scroll-reveal, .feature-card, .hero-card, .status-card').forEach((el) =>
      el.classList.add('is-visible')
    )
  }

  /* ─── Scroll reveal only (hero bg is static CSS) ─── */
  document.querySelectorAll('.section-title-line').forEach((line) => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) line.classList.add('is-drawn') },
      { threshold: 0.5 }
    )
    obs.observe(line)
  })
})()
