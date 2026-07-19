import { useEffect, useRef } from 'react'

/**
 * Scroll-triggered fade-in-up. Use for any block that should animate into view.
 * delay: 0–5 maps to staggered timing (100ms steps).
 */
export default function FadeInUp({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  once = true,
  ...props
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      el.classList.add('revealed')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('revealed')
        if (once) observer.unobserve(el)
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once])

  const delayClass = delay > 0 ? `reveal-delay-${Math.min(delay, 5)}` : ''

  return (
    <Tag
      ref={ref}
      className={`reveal ${delayClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  )
}
