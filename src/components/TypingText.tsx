"use client"

import { useEffect, useState } from 'react'

interface TypingTextProps {
  words: string[]
  className?: string
}

export default function TypingText({ words, className = '' }: TypingTextProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [typeSpeed, setTypeSpeed] = useState(150)

  useEffect(() => {
    const word = words[currentWordIndex]

    const timer = setTimeout(() => {
      if (isDeleting) {
        setCurrentText(word.substring(0, currentText.length - 1))
        setTypeSpeed(75)
      } else {
        setCurrentText(word.substring(0, currentText.length + 1))
        setTypeSpeed(150)
      }

      if (!isDeleting && currentText === word) {
        setTimeout(() => setIsDeleting(true), 1000)
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false)
        setCurrentWordIndex((prev) => (prev + 1) % words.length)
      }
    }, typeSpeed)

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentWordIndex, words, typeSpeed])

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}