import { useEffect } from 'react'

// Sections ease in as they are reached, and the hero phone closes up as you scroll past it.
const TARGETS = 'main h2, .intro > p, .price-list li, .three > div, .web-top .lead, .web-top .button, figure, .service-list > div, .apps-head .lead, .apps-head .button, .process li, .contact-grid .lead, .contact-list, form'

export default function useMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const items = [...document.querySelectorAll(TARGETS)]
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.transitionDelay = `${Math.min(i, 5) * 80}ms`
        e.target.classList.add('in')
        seen.unobserve(e.target)
      })
    }, { rootMargin: '0px 0px -8% 0px' })
    items.forEach((el) => { el.classList.add('reveal'); seen.observe(el) })

    const phone = document.querySelector('.phone')
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const past = Math.min(1, Math.max(0, -phone.getBoundingClientRect().top / (phone.clientHeight * 0.9)))
        phone.style.setProperty('--close', past.toFixed(3))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      seen.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      items.forEach((el) => el.classList.remove('reveal', 'in'))
    }
  }, [])
}
