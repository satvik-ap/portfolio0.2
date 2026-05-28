import { useEffect, useRef } from 'react'

/**
 * useReveal — scroll-triggered reveal hook using native IntersectionObserver.
 *
 * Attaches an observer to the returned ref. When the element enters the
 * viewport it receives the CSS class `revealed`, which triggers a
 * translateY(30px → 0) + opacity(0 → 1) transition defined in App.css.
 * The observer disconnects after the first intersection so the animation
 * only fires once.
 *
 * @param {object}  options
 * @param {number}  [options.threshold=0.15]  - fraction of element visible before triggering
 * @param {string}  [options.rootMargin='0px'] - IntersectionObserver rootMargin
 * @param {number}  [options.delay=0]          - optional CSS transition-delay in ms
 * @returns {React.RefObject}  attach to the element you want to animate
 */
export default function useReveal({
  threshold = 0.15,
  rootMargin = '0px',
  delay = 0,
} = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Apply optional stagger delay via inline style so the hook is self-contained
    if (delay) {
      el.style.transitionDelay = `${delay}ms`
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          observer.disconnect()
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return ref
}
