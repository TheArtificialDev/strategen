"use client"

import { useState, useEffect } from 'react'
import Card from './Card'

const testimonials = [
  {
    id: 1,
    name: "Leadership Team",
    company: "Origin Path",
    text: "StrateGen's strategic approach transformed our digital presence. Their deep market analysis helped us identify key opportunities we were missing. The website development and automation solutions have streamlined our operations significantly.",
    rating: 5
  },
  {
    id: 2,
    name: "Management Team",
    company: "Kidzee Kasavanahalli",
    text: "Working with StrateGen was a game-changer for our education center. Their competitor analysis revealed crucial insights about our market positioning, and the digital foundation they built has increased our enrollment inquiries by 200%.",
    rating: 5
  },
  {
    id: 3,
    name: "Founder",
    company: "The KP",
    text: "Exceptional work! StrateGen delivered exactly what we needed - a comprehensive digital strategy backed by solid research. Their automation solutions have saved us countless hours and improved our customer experience tremendously.",
    rating: 5
  },
  {
    id: 4,
    name: "Director",
    company: "Shilps Art",
    text: "StrateGen's understanding of our creative business was remarkable. They developed a beautiful, functional website that showcases our art perfectly, plus their industry analysis helped us reach new customer segments we never considered.",
    rating: 5
  }
]

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="relative max-w-4xl mx-auto">
      <Card className="p-8 relative overflow-hidden">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
              <span key={i} className="text-2xl text-yellow-400 animate-pulse">★</span>
            ))}
          </div>
          
          <blockquote className="text-xl md:text-2xl font-bold text-black mb-6 leading-relaxed">
            &ldquo;{testimonials[currentIndex].text}&rdquo;
          </blockquote>
          
          <div className="text-lg font-black text-blue-600">
            {testimonials[currentIndex].name}
          </div>
          <div className="text-base font-medium text-gray-600">
            {testimonials[currentIndex].company}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <button 
            onClick={prevTestimonial}
            className="w-12 h-12 bg-blue-600 border-4 border-black text-white font-black hover:bg-blue-700 hover:transform hover:scale-110 transition-all duration-200"
          >
            ←
          </button>
          
          <div className="flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 border-2 border-black transition-all duration-200 ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-white hover:bg-gray-200'
                }`}
              />
            ))}
          </div>
          
          <button 
            onClick={nextTestimonial}
            className="w-12 h-12 bg-blue-600 border-4 border-black text-white font-black hover:bg-blue-700 hover:transform hover:scale-110 transition-all duration-200"
          >
            →
          </button>
        </div>
      </Card>
    </div>
  )
}