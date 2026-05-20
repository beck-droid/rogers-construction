'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Home() {
  // Add your hero images here
  const heroImages = [
    '/hero-1.jpg',
    '/hero-2.jpg',
    '/hero-3.jpg',
    '/hero-4.jpg'
  ]
  
  const [currentImage, setCurrentImage] = useState(0)

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [heroImages.length])

  return (
    <div className="bg-white">
      {/* Rotating Hero Section */}
      <section className="relative h-screen min-h-[600px]">
        {/* Background Images - Fade Transition */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover'
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          </div>
        ))}
        
        {/* Hero Content */}
        <div className="relative h-full flex items-center justify-center text-white px-4 z-10">
          <div className="text-center max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-tight animate-fade-in">
              Rogers American<br />Construction
            </h1>
            <p className="text-2xl md:text-3xl mb-8 font-light tracking-wide">
              Built on Reputation
            </p>
            <p className="text-lg md:text-xl mb-12 text-gray-200 max-w-2xl mx-auto">
              25+ years of exceptional construction in Charleston, SC
            </p>
            <Link 
              href="/contact" 
              className="inline-block bg-white text-black px-12 py-4 text-lg font-semibold hover:bg-gray-100 transition"
            >
              GET STARTED
            </Link>
          </div>
        </div>

        {/* Image Indicators (Dots) */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentImage 
                  ? 'bg-white w-8' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows (Optional) */}
        <button
          onClick={() => setCurrentImage((prev) => prev === 0 ? heroImages.length - 1 : prev - 1)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-5xl hover:text-gray-300 transition z-20 hidden md:block"
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          onClick={() => setCurrentImage((prev) => (prev + 1) % heroImages.length)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-5xl hover:text-gray-300 transition z-20 hidden md:block"
          aria-label="Next image"
        >
          ›
        </button>
      </section>

{/* Simple Stats */}
<section className="py-20 px-4 border-b">
  <div className="max-w-7xl mx-auto">
    <div className="grid md:grid-cols-2 gap-12 text-center">
      <div>
        <div className="text-6xl font-bold text-black mb-2">25+</div>
        <div className="text-xl text-gray-600">Years Experience</div>
      </div>
      <div>
        <div className="text-6xl font-bold text-black mb-2">100%</div>
        <div className="text-xl text-gray-600">Client Satisfaction</div>
      </div>
    </div>
  </div>
</section>

      {/* Services - Clean Grid */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20">
            What We Do
          </h2>
          
          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto bg-black text-white flex items-center justify-center text-3xl font-bold">
                  01
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Commercial</h3>
              <p className="text-gray-600 leading-relaxed">
                Office buildings, retail spaces, and commercial developments built to specification.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto bg-black text-white flex items-center justify-center text-3xl font-bold">
                  02
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Residential</h3>
              <p className="text-gray-600 leading-relaxed">
                Custom homes, renovations, and additions crafted with precision and care.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto bg-black text-white flex items-center justify-center text-3xl font-bold">
                  03
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Consulting</h3>
              <p className="text-gray-600 leading-relaxed">
                Expert project planning, cost estimation, and construction guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-32 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-5xl md:text-6xl font-bold">
              Recent Work
            </h2>
            <Link 
              href="/portfolio" 
              className="text-lg font-semibold hover:underline hidden md:block"
            >
              View All Projects →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/portfolio" className="group">
              <div className="relative h-96 overflow-hidden bg-gray-200">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                <img 
                  src="/projects/60-bull-street-1.jpg" 
                  alt="60 Bull Street"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold mb-2">60 Bull Street</h3>
                <p className="text-gray-600">Historic Renovation</p>
              </div>
            </Link>

            <Link href="/portfolio" className="group">
              <div className="relative h-96 overflow-hidden bg-gray-200">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                <img 
                  src="/projects/cannon-distillery-1.jpg" 
                  alt="Cannon Distillery"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold mb-2">Cannon Distillery</h3>
                <p className="text-gray-600">Commercial</p>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link 
              href="/portfolio" 
              className="inline-block bg-black text-white px-8 py-3 font-semibold hover:bg-gray-800 transition"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Let's Build Something Together
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Contact us for a consultation or quote
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-black text-white px-12 py-5 text-lg font-semibold hover:bg-gray-800 transition"
          >
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </div>
  )
}