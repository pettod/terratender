'use client'

import Link from 'next/link'
import { useRef, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { demoTranslations, type Language } from '@/translations/demo'
import { getLocalizedPath } from '@/translations/common'

export default function Home() {
  const pathname = usePathname()
  const language: Language = pathname?.startsWith('/en') ? 'en' : 'fi'
  const t = demoTranslations[language]
  
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [isVideoHovered, setIsVideoHovered] = useState(false)
  const [clickedCard, setClickedCard] = useState<number | null>(null)
  const [expandedCard, setExpandedCard] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>()
  const positionRef = useRef(0)
  const lastTimeRef = useRef(0)
  const CARD_WIDTH = 368
  const CARD_GAP = 24
  const SCROLL_SPEED = 0.2 // pixels per frame

  const updateCardWidths = () => {
    if (!carouselRef.current) return

    const track = carouselRef.current.querySelector('.carousel-track') as HTMLElement
    if (!track) return

    // Update width for all cards (both original and cloned)
    const allCards = track.querySelectorAll('.carousel-card')
    // Calculate width based on current window width to avoid stale state
    const mobile = window.innerWidth < 768
    const width = mobile ? '268px' : `${CARD_WIDTH}px`
    
    allCards.forEach((card) => {
      (card as HTMLElement).style.width = width
    })
  }

  const setupCarousel = () => {
    if (!carouselRef.current) return

    const container = carouselRef.current
    const track = container.querySelector('.carousel-track') as HTMLElement
    if (!track) return

    // Check if clones already exist to prevent duplicates
    const existingClones = track.querySelectorAll('.carousel-card-clone')
    if (existingClones.length > 0) return

    // Duplicate all cards for seamless infinite loop
    const cards = track.querySelectorAll('.carousel-card:not(.carousel-card-clone)')
    
    // Clone all cards and append to end for seamless loop
    cards.forEach((card) => {
      const clone = card.cloneNode(true) as HTMLElement
      clone.classList.add('carousel-card-clone')
      track.appendChild(clone)
    })

    // Update widths after cloning to ensure consistency
    updateCardWidths()
  }

  const recycleCardWhenOutOfView = () => {
    if (!carouselRef.current) return

    const track = carouselRef.current.querySelector('.carousel-track') as HTMLElement
    if (!track) return

    const cards = track.querySelectorAll('.carousel-card:not(.carousel-card-clone)')
    const totalOriginalCards = cards.length
    const cardWidthWithGap = CARD_WIDTH + CARD_GAP
    const resetThreshold = -totalOriginalCards * cardWidthWithGap

    // When we've scrolled past all original cards, reset to start position
    // Since cloned cards are identical to originals, this reset is visually seamless
    if (positionRef.current <= resetThreshold) {
      positionRef.current = 0
      track.style.transform = `translateX(${positionRef.current}px)`
    }
  }

  const updateFrame = (currentTime: number) => {
    if (!carouselRef.current) return

    const track = carouselRef.current.querySelector('.carousel-track') as HTMLElement
    if (!track) return

    if (lastTimeRef.current === 0) {
      lastTimeRef.current = currentTime
    }

    // Constant speed scrolling
    positionRef.current -= SCROLL_SPEED
    track.style.transform = `translateX(${positionRef.current}px)`

    // Recycle cards for infinite loop
    recycleCardWhenOutOfView()

    lastTimeRef.current = currentTime
    animationFrameRef.current = requestAnimationFrame(updateFrame)
  }

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      updateCardWidths() // Update card widths immediately on resize
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    setupCarousel()
    lastTimeRef.current = 0
    animationFrameRef.current = requestAnimationFrame(updateFrame)

    return () => {
      window.removeEventListener('resize', checkMobile)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  // Update card widths when isMobile changes (including cloned cards)
  useEffect(() => {
    // Small delay to ensure carousel is set up
    const timeout = setTimeout(() => {
      updateCardWidths()
    }, 100)
    
    return () => clearTimeout(timeout)
  }, [isMobile])

  const handleCloseModal = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsVideoModalOpen(false)
      setIsClosing(false)
    }, 300) // Match animation duration
  }

  // Handle video modal
  useEffect(() => {
    if (isVideoModalOpen) {
      document.body.style.overflow = 'hidden'
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && !isClosing) {
          handleCloseModal()
        }
      }
      document.addEventListener('keydown', handleEscape)
      return () => {
        document.body.style.overflow = 'unset'
        document.removeEventListener('keydown', handleEscape)
      }
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isVideoModalOpen, isClosing])

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="w-full pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Card Container with Fading Image Background */}
          <div className="relative rounded-3xl pt-4 pb-[11.2rem] md:pb-[20rem] overflow-hidden bg-white">
            {/* Background Image with Fade Effect */}
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(/landscape.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                maskImage: 'radial-gradient(ellipse 80% 50% at center 35%, transparent 0%, transparent 40%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,1) 70%, rgba(0,0,0,1) 100%), linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0) 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 50% at center 35%, transparent 0%, transparent 40%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,1) 70%, rgba(0,0,0,1) 100%), linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0) 70%)',
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in'
              }}
            ></div>

            {/* Heading Section */}
            <div className="text-center mb-6 relative z-10 px-2.5 md:px-12 pt-[5.6rem] md:pt-[8rem] w-[95%] md:w-auto mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                {t.hero.title}
              </h2>
              <p className="text-base md:text-xl text-black font-light max-w-2xl mx-auto mb-6">
                {t.hero.description}
              </p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href={getLocalizedPath('/request-for-quote', language)}
                  className="inline-block bg-green-600 text-white hover:bg-green-700 px-10 py-2 rounded-full font-medium text-base md:text-lg transition-colors duration-100"
              >
                {t.hero.cta}
              </Link>
                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="inline-flex items-center gap-2 ring-2 ring-inset ring-green-600 text-green-600 bg-white/50 hover:ring-green-700 hover:text-green-700 px-10 py-2 rounded-full font-medium text-base md:text-lg transition-colors duration-100"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                    <path d="M10 8l6 4-6 4V8z" fill="currentColor"/>
                  </svg>
                  {t.hero.watchIntro}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div 
            className="relative rounded-3xl py-0 px-0 md:px-8 overflow-visible bg-white"
          >
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-4 relative z-10">
              {t.howItWorks.title}
            </h2>
            <p className="text-base md:text-lg text-black text-center mb-16 relative z-10 max-w-2xl mx-auto font-light">
              {t.howItWorks.subtitle}
            </p>
            
            {/* Five Card Row */}
            <div className="flex flex-col md:flex-row items-start justify-center gap-0 md:gap-2 mb-16 flex-wrap relative z-10">
            {/* Step 1 */}
            <div className="relative overflow-visible md:h-[252px] w-[calc(95%+1px)] md:w-auto mx-auto md:mx-0 md:max-w-[220px] mb-2 md:mb-0 md:px-0">
              <div 
                onClick={() => {
                  if (clickedCard === 1) {
                    setClickedCard(null)
                    setTimeout(() => setExpandedCard(null), 300)
                  } else {
                    setClickedCard(1)
                    setExpandedCard(1)
                  }
                }}
                className={`bg-white rounded-2xl border overflow-hidden w-full md:w-[220px] flex flex-col md:mt-[57px] cursor-pointer transition-all duration-300 md:shadow-xl md:hover:shadow-2xl ${clickedCard === 1 ? 'border-green-600 ring-1 ring-green-600' : 'border-gray-200'} ${clickedCard === 1 ? 'max-h-[500px] md:max-h-[500px]' : 'max-h-20 md:max-h-[200px]'}`}
                style={{ transition: 'max-height 0.3s ease-in-out, border-color 0.3s ease-in-out' }}
              >
              <div className="flex flex-row md:flex-col relative">
                <div className="bg-gradient-to-br from-white to-green-50 w-20 md:w-full h-20 md:h-24 flex items-center justify-center flex-shrink-0 border-b md:border-b border-r md:border-r-0 border-green-100">
                  <img src="/step_1.png" alt="1" className="h-16 md:h-20 w-auto" />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-center md:text-center md:items-center md:justify-center relative min-h-20 md:min-h-0">
                  {/* Title and mobile caret on same line - vertically centered with image */}
                  <div className="flex items-center justify-between md:justify-center mb-0 md:mb-2 absolute md:relative top-[40px] md:top-auto -translate-y-1/2 md:translate-y-0 left-4 md:left-auto right-4 md:right-auto w-[calc(100%-2rem)] md:w-auto">
                    <h3 className="text-base md:text-lg font-semibold text-gray-900">{t.howItWorks.step1.title}</h3>
                    {/* Mobile caret on right side */}
                    <button
                      onClick={() => {
                        if (clickedCard === 1) {
                          setClickedCard(null)
                          setTimeout(() => setExpandedCard(null), 300)
                        } else {
                          setClickedCard(1)
                          setExpandedCard(1)
                        }
                      }}
                      className="md:hidden"
                    >
                      <svg 
                        className={`w-5 h-5 transition-transform duration-300 text-black font-bold ${clickedCard === 1 ? 'rotate-180' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth={4}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                  </div>
                  {/* Description appears below - positioned to not overlap with centered title */}
                  {expandedCard === 1 && (
                    <p className="text-sm md:text-sm text-black font-light mt-20 md:mt-2 mb-0 md:mb-4 leading-relaxed animate-fade-in w-[calc(100%+6rem)] -ml-24 pl-4 pr-0 md:w-full md:ml-0 md:px-0">
                      {t.howItWorks.step1.description}
                    </p>
                  )}
                  {/* Desktop read more link */}
                  <a 
                    href="#" 
                    onClick={(e) => { 
                      e.preventDefault()
                      if (clickedCard === 1) {
                        setClickedCard(null)
                        setTimeout(() => setExpandedCard(null), 300)
                      } else {
                        setClickedCard(1)
                        setExpandedCard(1)
                      }
                    }}
                    className="text-green-600 hover:text-green-700 text-sm font-light inline-flex items-center gap-1 mt-2 md:mt-0 hidden md:inline-flex"
                  >
                    <span className="border-b border-green-600 hover:border-green-700">{clickedCard === 1 ? t.howItWorks.readLess : t.howItWorks.readMore}</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-300 ${clickedCard === 1 ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </a>
                </div>
              </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex md:hidden justify-start -mt-5 -mb-3 relative z-20 w-full pl-[33px]">
              <div className="bg-green-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="white" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <div className="hidden md:block -mx-4 relative z-10" style={{ marginTop: '141px' }}>
              <div className="bg-green-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="white" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Wrapper card for steps 2, 3, and 4 */}
            <div className="border border-gray-200 rounded-2xl px-2 md:px-3 pt-3 md:pt-4 pb-3 md:pb-4 flex flex-col relative overflow-visible md:h-[257px] w-full md:w-auto mx-auto md:mx-0 mb-2 md:mb-0" style={{ background: 'linear-gradient(to bottom, rgba(22, 163, 74, 0.08) 0%, rgba(22, 163, 74, 0.25) 30%, rgba(22, 163, 74, 0.4) 70%, rgba(22, 163, 74, 0.8) 100%)' }}>
              <p className="text-center text-base md:text-lg font-light text-black mb-2 md:mb-3 flex-shrink-0 relative z-10">
                {t.howItWorks.automatedLabel}
              </p>
              <div className="flex flex-col md:flex-row items-start justify-center gap-1 md:gap-2 flex-1 relative z-10">
                {/* Step 2 */}
                <div 
                  onClick={() => {
                    if (clickedCard === 2) {
                      setClickedCard(null)
                      setTimeout(() => setExpandedCard(null), 300)
                    } else {
                      setClickedCard(2)
                      setExpandedCard(2)
                    }
                  }}
                  className={`bg-white rounded-2xl border overflow-hidden w-full md:w-[220px] flex flex-col cursor-pointer transition-all duration-300 md:shadow-xl md:hover:shadow-2xl ${clickedCard === 2 ? 'border-green-600 ring-1 ring-green-600' : 'border-gray-200'} ${clickedCard === 2 ? 'max-h-[500px] md:max-h-[500px]' : 'max-h-20 md:max-h-[200px]'}`}
                  style={{ transition: 'max-height 0.3s ease-in-out, border-color 0.3s ease-in-out' }}
                >
                  <div className="flex flex-row md:flex-col relative">
                    <div className="bg-gradient-to-br from-white to-green-50 w-20 md:w-full h-20 md:h-24 flex items-center justify-center flex-shrink-0 border-b md:border-b border-r md:border-r-0 border-green-100">
                      <img src="/step_2.png" alt="2" className="h-16 md:h-20 w-auto" />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-center md:text-center md:items-center md:justify-center relative min-h-20 md:min-h-0">
                      {/* Title and mobile caret on same line - vertically centered with image */}
                      <div className="flex items-center justify-between md:justify-center mb-0 md:mb-2 absolute md:relative top-[40px] md:top-auto -translate-y-1/2 md:translate-y-0 left-4 md:left-auto right-4 md:right-auto w-[calc(100%-2rem)] md:w-auto">
                        <h3 className="text-base md:text-lg font-semibold text-gray-900">{t.howItWorks.step2.title}</h3>
                        {/* Mobile caret on right side */}
                        <button
                          onClick={() => {
                            if (clickedCard === 2) {
                              setClickedCard(null)
                              setTimeout(() => setExpandedCard(null), 300)
                            } else {
                              setClickedCard(2)
                              setExpandedCard(2)
                            }
                          }}
                          className="md:hidden"
                        >
                          <svg 
                            className={`w-5 h-5 transition-transform duration-300 text-black font-bold ${clickedCard === 2 ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth={4}
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                          </svg>
                        </button>
                      </div>
                      {/* Description appears below title */}
                      {expandedCard === 2 && (
                        <p className="text-sm md:text-sm text-black font-light mt-20 md:mt-2 mb-0 md:mb-4 leading-relaxed animate-fade-in w-[calc(100%+6rem)] -ml-24 pl-4 pr-0 md:w-full md:ml-0 md:px-0">
                          {t.howItWorks.step2.description}
                        </p>
                      )}
                      {/* Desktop read more link */}
                      <a 
                        href="#" 
                        onClick={(e) => { 
                          e.preventDefault()
                          if (clickedCard === 2) {
                            setClickedCard(null)
                            setTimeout(() => setExpandedCard(null), 300)
                          } else {
                            setClickedCard(2)
                            setExpandedCard(2)
                          }
                        }}
                        className="text-green-600 hover:text-green-700 text-sm font-light inline-flex items-center gap-1 mt-2 md:mt-0 hidden md:inline-flex"
                      >
                        <span className="border-b border-green-600 hover:border-green-700">{clickedCard === 2 ? t.howItWorks.readLess : t.howItWorks.readMore}</span>
                        <svg 
                          className={`w-4 h-4 transition-transform duration-300 ${clickedCard === 2 ? 'rotate-180' : ''}`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex md:hidden justify-start -my-4 relative z-20 w-full pl-6">
                  <div className="bg-green-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="white" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <div className="hidden md:block -mx-4 relative z-10 self-start" style={{ marginTop: '84px' }}>
                  <div className="bg-green-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="white" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Step 3 */}
                <div 
                  onClick={() => {
                    if (clickedCard === 3) {
                      setClickedCard(null)
                      setTimeout(() => setExpandedCard(null), 300)
                    } else {
                      setClickedCard(3)
                      setExpandedCard(3)
                    }
                  }}
                  className={`bg-white rounded-2xl border overflow-hidden w-full md:w-[220px] flex flex-col cursor-pointer transition-all duration-300 md:shadow-xl md:hover:shadow-2xl ${clickedCard === 3 ? 'border-green-600 ring-1 ring-green-600' : 'border-gray-200'} ${clickedCard === 3 ? 'max-h-[500px] md:max-h-[500px]' : 'max-h-20 md:max-h-[200px]'}`}
                  style={{ transition: 'max-height 0.3s ease-in-out, border-color 0.3s ease-in-out' }}
                >
                  <div className="flex flex-row md:flex-col relative">
                    <div className="bg-gradient-to-br from-white to-green-50 w-20 md:w-full h-20 md:h-24 flex items-center justify-center flex-shrink-0 border-b md:border-b border-r md:border-r-0 border-green-100">
                      <img src="/step_3.png" alt="3" className="h-16 md:h-20 w-auto" />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-center md:text-center md:items-center md:justify-center relative min-h-20 md:min-h-0">
                      {/* Title and mobile caret on same line - vertically centered with image */}
                      <div className="flex items-center justify-between md:justify-center mb-0 md:mb-2 absolute md:relative top-[40px] md:top-auto -translate-y-1/2 md:translate-y-0 left-4 md:left-auto right-4 md:right-auto w-[calc(100%-2rem)] md:w-auto">
                        <h3 className="text-base md:text-lg font-semibold text-gray-900">{t.howItWorks.step3.title}</h3>
                        {/* Mobile caret on right side */}
                        <button
                          onClick={() => {
                            if (clickedCard === 3) {
                              setClickedCard(null)
                              setTimeout(() => setExpandedCard(null), 300)
                            } else {
                              setClickedCard(3)
                              setExpandedCard(3)
                            }
                          }}
                          className="md:hidden"
                        >
                          <svg 
                            className={`w-5 h-5 transition-transform duration-300 text-black font-bold ${clickedCard === 3 ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth={4}
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                          </svg>
                        </button>
                      </div>
                      {/* Description appears below title */}
                      {expandedCard === 3 && (
                        <p className="text-sm md:text-sm text-black font-light mt-20 md:mt-2 mb-0 md:mb-4 leading-relaxed animate-fade-in w-[calc(100%+6rem)] -ml-24 pl-4 pr-0 md:w-full md:ml-0 md:px-0">
                          {t.howItWorks.step3.description}
                        </p>
                      )}
                      {/* Desktop read more link */}
                      <a 
                        href="#" 
                        onClick={(e) => { 
                          e.preventDefault()
                          if (clickedCard === 3) {
                            setClickedCard(null)
                            setTimeout(() => setExpandedCard(null), 300)
                          } else {
                            setClickedCard(3)
                            setExpandedCard(3)
                          }
                        }}
                        className="text-green-600 hover:text-green-700 text-sm font-light inline-flex items-center gap-1 mt-2 md:mt-0 hidden md:inline-flex"
                      >
                        <span className="border-b border-green-600 hover:border-green-700">{clickedCard === 3 ? t.howItWorks.readLess : t.howItWorks.readMore}</span>
                        <svg 
                          className={`w-4 h-4 transition-transform duration-300 ${clickedCard === 3 ? 'rotate-180' : ''}`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex md:hidden justify-start -my-4 relative z-20 w-full pl-6">
                  <div className="bg-green-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="white" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <div className="hidden md:block -mx-4 relative z-10 self-start" style={{ marginTop: '84px' }}>
                  <div className="bg-green-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="white" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Step 4 */}
                <div 
                  onClick={() => {
                    if (clickedCard === 4) {
                      setClickedCard(null)
                      setTimeout(() => setExpandedCard(null), 300)
                    } else {
                      setClickedCard(4)
                      setExpandedCard(4)
                    }
                  }}
                  className={`bg-white rounded-2xl border overflow-hidden w-full md:w-[220px] flex flex-col cursor-pointer transition-all duration-300 md:shadow-xl md:hover:shadow-2xl ${clickedCard === 4 ? 'border-green-600 ring-1 ring-green-600' : 'border-gray-200'} ${clickedCard === 4 ? 'max-h-[500px] md:max-h-[500px]' : 'max-h-20 md:max-h-[200px]'}`}
                  style={{ transition: 'max-height 0.3s ease-in-out, border-color 0.3s ease-in-out' }}
                >
                  <div className="flex flex-row md:flex-col relative">
                    <div className="bg-gradient-to-br from-white to-green-50 w-20 md:w-full h-20 md:h-24 flex items-center justify-center flex-shrink-0 border-b md:border-b border-r md:border-r-0 border-green-100">
                      <img src="/step_4.png" alt="4" className="h-16 md:h-20 w-auto" />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-center md:text-center md:items-center md:justify-center relative min-h-20 md:min-h-0">
                      {/* Title and mobile caret on same line - vertically centered with image */}
                      <div className="flex items-center justify-between md:justify-center mb-0 md:mb-2 absolute md:relative top-[40px] md:top-auto -translate-y-1/2 md:translate-y-0 left-4 md:left-auto right-4 md:right-auto w-[calc(100%-2rem)] md:w-auto">
                        <h3 className="text-base md:text-lg font-semibold text-gray-900">{t.howItWorks.step4.title}</h3>
                        {/* Mobile caret on right side */}
                        <button
                          onClick={() => {
                            if (clickedCard === 4) {
                              setClickedCard(null)
                              setTimeout(() => setExpandedCard(null), 300)
                            } else {
                              setClickedCard(4)
                              setExpandedCard(4)
                            }
                          }}
                          className="md:hidden"
                        >
                          <svg 
                            className={`w-5 h-5 transition-transform duration-300 text-black font-bold ${clickedCard === 4 ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth={4}
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                          </svg>
                        </button>
                      </div>
                      {/* Description appears below title */}
                      {expandedCard === 4 && (
                        <p className="text-sm md:text-sm text-black font-light mt-20 md:mt-2 mb-0 md:mb-4 leading-relaxed animate-fade-in w-[calc(100%+6rem)] -ml-24 pl-4 pr-0 md:w-full md:ml-0 md:px-0">
                          {t.howItWorks.step4.description}
                        </p>
                      )}
                      {/* Desktop read more link */}
                      <a 
                        href="#" 
                        onClick={(e) => { 
                          e.preventDefault()
                          if (clickedCard === 4) {
                            setClickedCard(null)
                            setTimeout(() => setExpandedCard(null), 300)
                          } else {
                            setClickedCard(4)
                            setExpandedCard(4)
                          }
                        }}
                        className="text-green-600 hover:text-green-700 text-sm font-light inline-flex items-center gap-1 mt-2 md:mt-0 hidden md:inline-flex"
                      >
                        <span className="border-b border-green-600 hover:border-green-700">{clickedCard === 4 ? t.howItWorks.readLess : t.howItWorks.readMore}</span>
                        <svg 
                          className={`w-4 h-4 transition-transform duration-300 ${clickedCard === 4 ? 'rotate-180' : ''}`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex md:hidden justify-start -mt-5 -mb-3 relative z-20 w-full pl-[33px]">
              <div className="bg-green-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="white" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <div className="hidden md:block -mx-4 relative z-10" style={{ marginTop: '141px' }}>
              <div className="bg-green-600 rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="white" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Step 5 */}
            <div className="relative overflow-visible md:h-[252px] w-[calc(95%+1px)] md:w-auto mx-auto md:mx-0 md:max-w-[220px] md:px-0">
              <div 
                onClick={() => {
                  if (clickedCard === 5) {
                    setClickedCard(null)
                    setTimeout(() => setExpandedCard(null), 300)
                  } else {
                    setClickedCard(5)
                    setExpandedCard(5)
                  }
                }}
                className={`bg-white rounded-2xl border overflow-hidden w-full md:w-[220px] flex flex-col md:mt-[57px] cursor-pointer transition-all duration-300 md:shadow-xl md:hover:shadow-2xl ${clickedCard === 5 ? 'border-green-600 ring-1 ring-green-600' : 'border-gray-200'} ${clickedCard === 5 ? 'max-h-[500px] md:max-h-[500px]' : 'max-h-20 md:max-h-[200px]'}`}
                style={{ transition: 'max-height 0.3s ease-in-out, border-color 0.3s ease-in-out' }}
              >
              <div className="flex flex-row md:flex-col relative">
                <div className="bg-gradient-to-br from-white to-green-50 w-20 md:w-full h-20 md:h-24 flex items-center justify-center flex-shrink-0 border-b md:border-b border-r md:border-r-0 border-green-100">
                  <img src="/step_5.png" alt="5" className="h-16 md:h-20 w-auto" />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-center md:text-center md:items-center md:justify-center relative min-h-20 md:min-h-0">
                  {/* Title and mobile caret on same line - vertically centered with image */}
                  <div className="flex items-center justify-between md:justify-center mb-0 md:mb-2 absolute md:relative top-[40px] md:top-auto -translate-y-1/2 md:translate-y-0 left-4 md:left-auto right-4 md:right-auto w-[calc(100%-2rem)] md:w-auto">
                    <h3 className="text-base md:text-lg font-semibold text-gray-900">{t.howItWorks.step5.title}</h3>
                    {/* Mobile caret on right side */}
                    <button
                      onClick={() => {
                        if (clickedCard === 5) {
                          setClickedCard(null)
                          setTimeout(() => setExpandedCard(null), 300)
                        } else {
                          setClickedCard(5)
                          setExpandedCard(5)
                        }
                      }}
                      className="md:hidden"
                    >
                      <svg 
                        className={`w-5 h-5 transition-transform duration-300 text-black font-bold ${clickedCard === 5 ? 'rotate-180' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth={4}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                  </div>
                  {/* Description appears below title */}
                  {expandedCard === 5 && (
                    <p className="text-sm md:text-sm text-black font-light mt-20 md:mt-2 mb-0 md:mb-4 leading-relaxed animate-fade-in w-[calc(100%+6rem)] -ml-24 pl-4 pr-0 md:w-full md:ml-0 md:px-0">
                      {t.howItWorks.step5.description}
                    </p>
                  )}
                  {/* Desktop read more link */}
                  <a 
                    href="#" 
                    onClick={(e) => { 
                      e.preventDefault()
                      if (clickedCard === 5) {
                        setClickedCard(null)
                        setTimeout(() => setExpandedCard(null), 300)
                      } else {
                        setClickedCard(5)
                        setExpandedCard(5)
                      }
                    }}
                    className="text-green-600 hover:text-green-700 text-sm font-light inline-flex items-center gap-1 mt-2 md:mt-0 hidden md:inline-flex"
                  >
                    <span className="border-b border-green-600 hover:border-green-700">{clickedCard === 5 ? t.howItWorks.readLess : t.howItWorks.readMore}</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-300 ${clickedCard === 5 ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </a>
                </div>
              </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Testimonial Cards Container with Gradient Background */}
          <div 
            className="relative rounded-3xl py-12 overflow-hidden"
            style={{
              background: 'linear-gradient(to bottom, white 15%, rgba(22, 163, 74, 0.1) 30%, rgba(22, 163, 74, 0.4) 40%, rgb(22, 163, 74, 0.9) 60%, rgb(15, 118, 53) 80%, rgb(13, 76, 37) 100%)'
            }}
          >
            {/* Heading Section */}
            <div className="text-center mb-6 relative z-10 px-2.5 md:px-16 w-[95%] md:w-auto mx-auto">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
                {t.testimonials.title}
              </h2>
              <p className="text-base md:text-lg text-black font-light max-w-2xl mx-auto mb-20">
                {t.testimonials.description}
              </p>
            </div>

            {/* Infinite Scrolling Carousel */}
            <div 
              ref={carouselRef}
              className="relative z-10 overflow-hidden w-full"
              style={{ 
                maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 2%, rgba(0,0,0,1) 5%, rgba(0,0,0,1) 95%, rgba(0,0,0,0.4) 98%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 2%, rgba(0,0,0,1) 5%, rgba(0,0,0,1) 95%, rgba(0,0,0,0.4) 98%, transparent 100%)'
              }}
            >
              <div className="carousel-track flex" style={{ gap: `${CARD_GAP}px` }}>
                {t.testimonials.items.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="carousel-card flex-shrink-0"
                    style={{
                      width: isMobile ? '268px' : `${CARD_WIDTH}px`,
                      height: '245px'
                    }}
                  >
                    <div className="bg-white/25 backdrop-blur-lg rounded-2xl p-6 border border-white/30 h-full flex flex-col transition-colors duration-300 hover:bg-white/30">
                      <div className="text-6xl text-white/70 leading-none -mb-4">〞</div>
                      <p className="text-white mb-6 leading-relaxed italic flex-grow text-sm md:text-base">
                        {testimonial.text}
                      </p>
                      <p className="text-white leading-relaxed text-sm md:text-base">– {testimonial.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us / CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6">
            {t.whyUs.title}
          </h2>
          <p className="text-base md:text-lg text-black font-light mx-auto mb-6">
            {t.whyUs.description}
          </p>
          <Link
            href={getLocalizedPath('/request-for-quote', language)}
            className="inline-block bg-green-600 text-white hover:bg-green-700 px-10 py-2 rounded-full font-medium text-base md:text-lg transition-colors duration-100"
          >
            {t.whyUs.cta}
          </Link>
        </div>
      </section>

      <Footer />

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div 
          className={`fixed inset-0 z-50 flex items-center justify-center ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`}
          onClick={handleCloseModal}
        >
          {/* Darkened backdrop */}
          <div className={`absolute inset-0 bg-black/75 backdrop-blur-sm ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`}></div>
          
          {/* Video container */}
          <div 
            className={`relative z-10 ${isClosing ? 'animate-fade-out-scale' : 'animate-fade-in-scale'}`}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={() => setIsVideoHovered(true)}
            onMouseLeave={() => setIsVideoHovered(false)}
          >
            <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl w-full max-w-6xl mx-4">
              {/* Video */}
              <video 
                src="/demo.mp4" 
                controls 
                autoPlay
                className="w-full"
                style={{ maxHeight: '90vh' }}
              >
                Your browser does not support the video tag.
              </video>
            </div>
            
            {/* Close button - outside video, to the right */}
            <button
              onClick={handleCloseModal}
              className={`absolute -right-12 top-0 z-20 text-white hover:text-gray-300 transition-all duration-100 bg-black/70 rounded-full p-2 ${
                isVideoHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
              }`}
              aria-label="Close video"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
