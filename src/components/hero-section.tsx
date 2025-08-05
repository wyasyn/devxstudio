'use client'
import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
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
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0) // -1 for prev, 1 for next, 0 for initial/auto
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setIndex((i) => (i + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Remove initial load flag after first render
    const timeout = setTimeout(() => {
      setIsInitialLoad(false)
    }, 100)
    return () => clearTimeout(timeout)
  }, [])

  const nextSlide = () => {
    setDirection(1)
    setIndex((i) => (i + 1) % slides.length)
  }

  const prevSlide = () => {
    setDirection(-1)
    setIndex((i) => (i - 1 + slides.length) % slides.length)
  }

  const goToSlide = (i: number) => {
    if (i > index) {
      setDirection(1)
    } else if (i < index) {
      setDirection(-1)
    }
    setIndex(i)
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      scale: 1,
      opacity: 0.3,
    }),
    center: {
      x: 0,
      scale: 1,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      scale: 1,
      opacity: 0.3,
    }),
    initial: {
      scale: 1.1,
      opacity: 0,
    },
  }

  return (
    <div className="relative w-full h-[90vh] overflow-hidden">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={slideVariants}
          initial={isInitialLoad ? 'initial' : 'enter'}
          animate="center"
          exit="exit"
          transition={{
            duration: isInitialLoad ? 1.2 : 0.8,
            ease: isInitialLoad ? 'easeOut' : [0.25, 0.1, 0.25, 1],
            opacity: { duration: isInitialLoad ? 1.2 : 0.4 },
          }}
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${slides[index].image})`,
          }}
        >
          <div className="w-full h-full bg-black/60 flex items-end  px-6 md:px-12 lg:px-16 pb-24 lg:pb-32">
            <motion.div
              className="max-w-3xl space-y-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: isInitialLoad ? 0.6 : 0.3, duration: 0.8 }}
            >
              <h1 className="text-4xl text-slate-100 md:text-6xl font-serif font-bold">
                {slides[index].title}
              </h1>
              <p className="text-lg md:text-xl text-slate-300">{slides[index].subtitle}</p>
              <Button className="mt-4 " size={'lg'} asChild>
                <Link href="/contact">
                  {' '}
                  <ExternalLink className="w-5 h-5" /> {slides[index].cta}
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, i) => (
          <button
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            key={i}
            onClick={() => goToSlide(i)}
            className={cn(
              'w-3 h-3 rounded-full transition-all duration-300',
              i === index ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/60',
            )}
          />
        ))}
      </div>

      {/* Prev/Next Arrows
      <button
        type="button"
        aria-label="Previous slide"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl hover:text-white/80 transition-colors duration-200 bg-black/20 rounded-full w-12 h-12 flex items-center justify-center backdrop-blur-sm"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-3xl hover:text-white/80 transition-colors duration-200 bg-black/20 rounded-full w-12 h-12 flex items-center justify-center backdrop-blur-sm"
      >
        ›
      </button> */}
    </div>
  )
}
