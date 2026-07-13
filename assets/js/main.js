(function () {
  const cfg = window.NARAKA_CONFIG
  if (!cfg) return

  function track(event, detail) {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event, ...detail })
    if (typeof gtag === 'function') {
      gtag('event', event, detail)
    }
  }

  function buildRedirectUrl(source, hero) {
    const url = new URL(cfg.redirectUrl)
    url.searchParams.set('utm_source', 'naraka-bladepoint-cheats')
    url.searchParams.set('utm_medium', 'cta')
    url.searchParams.set('utm_campaign', source || 'site')
    if (hero) url.searchParams.set('utm_content', hero)
    return url.toString()
  }


  document.querySelectorAll('[data-cta="buy"], a.cta-buy').forEach((el) => {
    const source = el.dataset.tracking || el.dataset.source || 'buy-click'
    const hero = el.dataset.hero || ''
    el.setAttribute('href', buildRedirectUrl(source, hero))
    el.setAttribute('target', '_blank')
    el.setAttribute('rel', 'noopener noreferrer nofollow')
    if (!el.dataset.cta) el.dataset.cta = 'buy'
    el.addEventListener('click', () => {
      track('buy_cheat_click', {
        tracking_id: source,
        hero,
        page: location.pathname,
      })
    })
  })

  const menuToggle = document.querySelector('.menu-toggle')
  const nav = document.querySelector('.site-nav')
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open')
      menuToggle.setAttribute('aria-expanded', String(open))
    })
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('open')
        menuToggle.setAttribute('aria-expanded', 'false')
      }
    })
  }

  const stickyCta = document.querySelector('.sticky-cta')
  if (stickyCta) {
    const observer = new IntersectionObserver(
      ([entry]) => stickyCta.classList.toggle('visible', !entry.isIntersecting),
      { threshold: 0 }
    )
    const heroCta = document.querySelector('.hero-cta-anchor')
    if (heroCta) observer.observe(heroCta)
  }

  let maxScroll = 0
  window.addEventListener(
    'scroll',
    () => {
      const pct = Math.round(
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      )
      if (pct > maxScroll && pct % 25 === 0) {
        maxScroll = pct
        track('scroll_depth', { depth: pct, page: location.pathname })
      }
    },
    { passive: true }
  )

  const statusBadge = document.querySelector('[data-status-badge]')
  if (statusBadge && cfg.detectionStatus === 'undetected') {
    statusBadge.classList.add('status-undetected')
    statusBadge.textContent = 'Undetected'
  }
})()
