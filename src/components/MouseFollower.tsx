"use client"

import { useRef, useEffect, useCallback } from 'react'

export default function MouseFollower() {
  const followerRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef({ x: 0, y: 0 })
  const isHoveringRef = useRef(false)
  const rafId = useRef<number | null>(null)

  const updateFollowerPosition = useCallback(() => {
    if (followerRef.current) {
      const follower = followerRef.current
      const { x, y } = positionRef.current
      const size = isHoveringRef.current ? 48 : 24
      const offset = size / 2

      // Use transform for better performance than left/top
      follower.style.transform = `translate3d(${x - offset}px, ${y - offset}px, 0)`
      follower.style.width = `${size}px`
      follower.style.height = `${size}px`
      
      const innerDiv = follower.firstChild as HTMLElement
      if (innerDiv) {
        innerDiv.style.backgroundColor = isHoveringRef.current ? 
          'rgba(0, 102, 255, 0.2)' : 'transparent'
      }
    }
  }, [])

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      positionRef.current = { x: e.clientX, y: e.clientY }
      
      // Cancel previous animation frame
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
      
      // Schedule update for next frame
      rafId.current = requestAnimationFrame(updateFollowerPosition)
    }

    const handleMouseEnter = () => {
      isHoveringRef.current = true
      rafId.current = requestAnimationFrame(updateFollowerPosition)
    }
    
    const handleMouseLeave = () => {
      isHoveringRef.current = false
      rafId.current = requestAnimationFrame(updateFollowerPosition)
    }

    // Throttle mousemove for better performance
    let ticking = false
    const throttledUpdatePosition = (e: MouseEvent) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updatePosition(e)
          ticking = false
        })
        ticking = true
      }
    }

    // Add optimized mouse move listener
    document.addEventListener('mousemove', throttledUpdatePosition, { passive: true })

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, [role="button"]')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter, { passive: true })
      el.addEventListener('mouseleave', handleMouseLeave, { passive: true })
    })

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
      document.removeEventListener('mousemove', throttledUpdatePosition)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [updateFollowerPosition])

  return (
    <div 
      ref={followerRef}
      className="fixed pointer-events-none z-50 w-6 h-6 will-change-transform"
      style={{
        transition: 'width 0.2s ease, height 0.2s ease',
      }}
    >
      <div 
        className="w-full h-full border-2 border-blue-600 rounded-full will-change-auto"
        style={{
          transition: 'background-color 0.2s ease',
        }}
      />
    </div>
  )
}