"use client"

import { useEffect, useRef } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  className?: string
}

export default function ScrollReveal({ 
  children, 
  direction = 'up', 
  delay = 0, 
  className = '' 
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.style.transform = 'translate3d(0, 0, 0)'
          element.style.opacity = '1'
          observer.unobserve(element)
        }
      },
      { threshold: 0.1 }
    )

    // Set initial state based on direction
    const transforms = {
      up: 'translate3d(0, 50px, 0)',
      down: 'translate3d(0, -50px, 0)',
      left: 'translate3d(-50px, 0, 0)',
      right: 'translate3d(50px, 0, 0)'
    }

    element.style.transform = transforms[direction]
    element.style.opacity = '0'
    element.style.transition = `all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms`

    observer.observe(element)

    return () => observer.disconnect()
  }, [direction, delay])

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  )
}