'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type ScrollRevealProps = {
  children: ReactNode
  delay?: number
}

let revealObserver: IntersectionObserver | undefined

function getRevealObserver() {
  revealObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement
          element.dataset.revealVisible = 'true'
          revealObserver?.unobserve(element)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )

  return revealObserver
}

export function ScrollReveal({ children, delay = 0 }: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current

    if (
      !element ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    element.style.setProperty('--reveal-delay', `${Math.min(delay, 320)}ms`)
    document.documentElement.classList.add('scroll-reveal-ready')

    const observer = getRevealObserver()
    observer.observe(element)

    return () => observer.unobserve(element)
  }, [delay])

  return (
    <div ref={elementRef} data-scroll-reveal>
      {children}
    </div>
  )
}
