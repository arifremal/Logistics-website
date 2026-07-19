import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n'

/**
 * Site-wide scroll reveal: fades in every main section + footer on scroll,
 * and staggers card grids as they enter the viewport.
 */
export default function ScrollReveal() {
  const { pathname } = useLocation()
  const { lang } = useLanguage()

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const sections = Array.from(document.querySelectorAll('main section'))
    const footer = document.querySelector('footer')
    const grids = Array.from(
      document.querySelectorAll(
        'main section .grid, main section .space-y-8, main section .space-y-10',
      ),
    ).filter(
      (el) =>
        el.children.length >= 2 &&
        !el.closest('form') &&
        !el.classList.contains('divide-x'),
    )

    sections.forEach((el) => el.classList.add('reveal'))
    if (footer) footer.classList.add('reveal')
    grids.forEach((el) => {
      el.classList.add('reveal-stagger')
      el.classList.remove('revealed')
    })
    sections.forEach((el) => el.classList.remove('revealed'))
    if (footer) footer.classList.remove('revealed')

    const sectionTargets = [...sections, ...(footer ? [footer] : [])]
    const allObserved = [...sectionTargets, ...grids]

    if (reduce) {
      allObserved.forEach((el) => el.classList.add('revealed'))
      return
    }

    const isInView = (el) => {
      const rect = el.getBoundingClientRect()
      return rect.top < window.innerHeight * 0.92 && rect.bottom > 40
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
    )

    sectionTargets.forEach((el, i) => {
      if (i === 0 || isInView(el)) {
        el.classList.add('revealed')
        return
      }
      observer.observe(el)
    })

    grids.forEach((el) => {
      if (isInView(el)) {
        el.classList.add('revealed')
        return
      }
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname, lang])

  return null
}
