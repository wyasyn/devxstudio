'use client'
import { useEffect, useState, useRef } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

const slides = [
  {
    title: 'High-Performance Websites',
    subtitle:
      'We design and build modern, responsive websites that load fast, look amazing, and convert visitors into customers.',
    cta: 'Start Your Website',
    image:
      'https://images.unsplash.com/photo-1676279169915-26c22b393944?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Mobile Apps That Scale',
    subtitle:
      'From concept to launch, we build powerful cross-platform apps using React Native tailored to your business.',
    cta: "Let's Build Your App",
    image:
      'https://images.unsplash.com/photo-1601972602237-8c79241e468b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Design That Tells Your Story',
    subtitle:
      'Visually striking UI/UX and branding that captures attention and leaves a lasting impression.',
    cta: 'Get a Design Makeover',
    image:
      'https://images.unsplash.com/photo-1587440871875-191322ee64b0?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Website SEO & Optimization',
    subtitle:
      'Get expert consultations, speed boosts, SEO, and maintenance for your existing website to enhance performance and visibility.',
    cta: 'Improve My Website',
    image:
      'https://images.unsplash.com/photo-1583932692953-fa66ea3246ea?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
]

export default function HeroCarousel() {
  const [translateX, setTranslateX] = useState(-100) // Start at first duplicate
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  // Create slides with duplicates for infinite loop: [last, ...original, first]
  const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]]

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsInitialLoad(false)
    }, 100)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 5000)
    return () => clearInterval(timer)
  }, [currentSlide, translateX, isTransitioning])

  const nextSlide = () => {
    if (isTransitioning) return

    setIsTransitioning(true)

    // Move to next position
    const newTranslateX = translateX - 100
    setTranslateX(newTranslateX)

    // Update current slide index
    const newSlideIndex = (currentSlide + 1) % slides.length
    setCurrentSlide(newSlideIndex)

    setTimeout(() => {
      // Check if we need to reset to beginning (we're at the duplicate)
      if (newTranslateX === -(slides.length + 1) * 100) {
        // Jump back to first real slide without animation
        setTranslateX(-100)
      }
      setIsTransitioning(false)
    }, 800)
  }

  const goToSlide = (slideIndex: number) => {
    if (isTransitioning) return

    setIsTransitioning(true)
    setCurrentSlide(slideIndex)
    setTranslateX(-(slideIndex + 1) * 100) // +1 because of the duplicate at start

    setTimeout(() => {
      setIsTransitioning(false)
    }, 800)
  }

  return (
    <div className="relative w-full h-screen md:h-[90dvh] overflow-hidden">
      <div
        ref={containerRef}
        className="flex h-full w-full"
        style={{
          transform: `translateX(${translateX}%)`,
          transition: isTransitioning
            ? `transform ${isInitialLoad ? '1200ms' : '800ms'} ${isInitialLoad ? 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'cubic-bezier(0.25, 0.1, 0.25, 1)'}`
            : 'none',
        }}
      >
        {extendedSlides.map((slide, index) => {
          // Determine if this slide should show content (only real slides, not duplicates)
          const isRealSlide = index > 0 && index <= slides.length
          const realSlideIndex = index - 1
          const shouldShowContent = isRealSlide && realSlideIndex === currentSlide

          return (
            <div
              key={`slide-${index}`}
              className="min-w-full w-full h-full flex-shrink-0 relative bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundPosition: 'center center',
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
              }}
            >
              {/* Dark overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

              {/* Content container */}
              <div className="relative z-10 w-full h-full flex items-end pb-20 md:pb-32 justify-start container">
                <motion.div
                  className="max-w-4xl w-full space-y-4 sm:space-y-6"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{
                    y: shouldShowContent ? 0 : 30,
                    opacity: shouldShowContent ? 1 : 0,
                  }}
                  transition={{
                    delay: shouldShowContent ? (isInitialLoad ? 0.6 : 0.3) : 0,
                    duration: 0.8,
                  }}
                >
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-slate-100 font-serif font-bold leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto sm:mx-0 leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <div className="pt-2 sm:pt-4">
                    <Button
                      className="w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4"
                      size={'lg'}
                      asChild
                    >
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                        {slide.cta}
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-3 z-20">
        {slides.map((_, i) => (
          <button
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            key={i}
            onClick={() => goToSlide(i)}
            className={cn(
              'w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 touch-manipulation',
              currentSlide === i
                ? 'bg-white scale-125 shadow-lg'
                : 'bg-white/40 hover:bg-white/60 active:bg-white/80',
            )}
          />
        ))}
      </div>
    </div>
  )
}
