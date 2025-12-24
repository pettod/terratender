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
  
  // Typing animation state
  const [typedText, setTypedText] = useState('')
  const [buttonClicked, setButtonClicked] = useState(false)
  const [showBorderAnimation, setShowBorderAnimation] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [buttonSize, setButtonSize] = useState({ width: 0, height: 0 })
  const [showTitle, setShowTitle] = useState(false)
  const [showInputField, setShowInputField] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const [hideToLeft, setHideToLeft] = useState(false)
  const [currentStep, setCurrentStep] = useState(1) // Track which step we're on
  const [showStep2Title, setShowStep2Title] = useState(false)
  const [showStep2Image, setShowStep2Image] = useState(false)
  const [hideStep2ToLeft, setHideStep2ToLeft] = useState(false)
  const [showStep3Title, setShowStep3Title] = useState(false)
  const [hideStep3ToLeft, setHideStep3ToLeft] = useState(false)
  const [showStep3Images, setShowStep3Images] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const hasInitialAnimationRun = useRef(false)
  
  // Button click handler
  const handleButtonClick = () => {
    setButtonClicked(true)
    setTimeout(() => {
      setButtonClicked(false)
    }, 200) // Animation duration
  }

  // Ref to store the button click handler for use in useEffect
  const handleButtonClickRef = useRef(handleButtonClick)
  handleButtonClickRef.current = handleButtonClick

  const carouselRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>()
  const positionRef = useRef(0)
  const lastTimeRef = useRef(0)
  const CARD_WIDTH = 368
  const CARD_GAP = 24
  const SCROLL_SPEED = 0.2 // pixels per frame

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
    setupCarousel()
    lastTimeRef.current = 0
    animationFrameRef.current = requestAnimationFrame(updateFrame)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  // Measure button size for border animation
  useEffect(() => {
    if (buttonRef.current && showBorderAnimation) {
      const rect = buttonRef.current.getBoundingClientRect()
      setButtonSize({ width: rect.width, height: rect.height })
    }
  }, [showBorderAnimation])

  // Title and input field animation sequence - triggered on scroll (only for initial load)
  useEffect(() => {
    // Only use observer for the first round, after that use manual restart logic
    if (hasInitialAnimationRun.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !showTitle && !hasInitialAnimationRun.current) {
            hasInitialAnimationRun.current = true
            // Show title immediately when card is visible
            setShowTitle(true)
            // Show input field after 1 second delay
            setTimeout(() => {
              setShowInputField(true)
              // Show button shortly after input field
              setTimeout(() => {
                setShowButton(true)
              }, 300)
            }, 1000)
            // Unobserve after triggering to prevent re-triggering
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.3, // Trigger when 30% of the card is visible
      }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    }
  }, [showTitle])

  // Typing animation effect
  useEffect(() => {
    if (!showButton) return // Don't start typing until button is visible
    
    const typingText = "Tarvitsen seuraavat materiaalit pihan kunnostukseen: 10 m³ multaa, 200 m² siirtonurmea, 50 kg lannoitetta ja 20 kpl kukkia."
    let currentIndex = 0
    let isDeleting = false
    let timeoutId: NodeJS.Timeout

    const typeText = () => {
      if (!isDeleting && currentIndex < typingText.length) {
        // Typing forward
        setTypedText(typingText.slice(0, currentIndex + 1))
        currentIndex++
        timeoutId = setTimeout(typeText, 30) // Typing speed (faster)
      } else if (!isDeleting && currentIndex === typingText.length) {
        // Text is complete, wait 800ms before starting border animation
        setTimeout(() => {
          setShowBorderAnimation(true)
          // After border animation completes, animate button click
          setTimeout(() => {
            setShowBorderAnimation(false)
            setTimeout(() => {
              handleButtonClickRef.current?.()
              // Wait for button click animation to complete, then add a slight delay before hiding
              setTimeout(() => {
                // Animate title and text field to the left
                setHideToLeft(true)
                // After slide-out animation completes, transition to step 2
                setTimeout(() => {
                  // Reset step 1 elements
                  setHideToLeft(false)
                  setShowTitle(false)
                  setShowInputField(false)
                  setShowButton(false)
                  setTypedText('')
                  // Transition to step 2
                  setCurrentStep(2)
                  // Wait for transform to complete reset
                  setTimeout(() => {
                    // Show step 2 title from top
                    setShowStep2Title(true)
                    // Show step 2 image from below after a longer delay
                    setTimeout(() => {
                      setShowStep2Image(true)
                      // After step 2 is fully shown, wait longer then transition to step 3
                      setTimeout(() => {
                        // Hide step 2 to the left
                        setHideStep2ToLeft(true)
                        // After slide-out animation completes, transition to step 3
                        setTimeout(() => {
                          // Reset step 2 elements
                          setHideStep2ToLeft(false)
                          setShowStep2Title(false)
                          setShowStep2Image(false)
                          // Transition to step 3
                          setCurrentStep(3)
                          // Wait for transform to complete reset
                          setTimeout(() => {
                            // Show step 3 title from top
                            setShowStep3Title(true)
                            // Show seller images after title appears
                            setTimeout(() => {
                              setShowStep3Images(true)
                            }, 500)
                            // After step 3 title is shown, wait then slide left and restart loop
                            setTimeout(() => {
                              // Hide step 3 to the left
                              setHideStep3ToLeft(true)
                              // After slide-out animation completes, restart from step 1
                              setTimeout(() => {
                                // Reset all states
                                setHideStep3ToLeft(false)
                                setShowStep3Title(false)
                                setShowStep3Images(false)
                                setCurrentStep(1)
                                setShowTitle(false)
                                setShowInputField(false)
                                setShowButton(false)
                                setTypedText('')
                                setButtonClicked(false)
                                setShowBorderAnimation(false)
                                setHideToLeft(false)
                                // Reset step 2 states
                                setShowStep2Title(false)
                                setShowStep2Image(false)
                                setHideStep2ToLeft(false)
                                // Wait for transform to complete reset
                                setTimeout(() => {
                                  // Restart the sequence - title will appear from top
                                  setShowTitle(true)
                                  setTimeout(() => {
                                    setShowInputField(true)
                                    setTimeout(() => {
                                      setShowButton(true)
                                    }, 300)
                                  }, 1000)
                                }, 550) // Wait for transition to complete (500ms) plus buffer
                              }, 600) // Wait for slide-out animation to complete
                            }, 2000) // Wait 2 seconds after step 3 title appears
                          }, 550) // Wait for transition to complete (500ms) plus buffer
                        }, 600) // Wait for slide-out animation to complete
                      }, 4000) // Wait 4 seconds after step 2 image appears
                    }, 1000) // Increased delay between title and map (from 500ms to 1500ms)
                  }, 550) // Wait for transition to complete (500ms) plus buffer
                }, 600) // Wait for slide-out animation to complete
              }, 600) // Wait for button click animation (200ms) plus additional delay before hiding
            }, 200) // Small delay after border disappears
          }, 2000) // Border animation duration (1.8s animation + buffer)
        }, 800) // Delay before starting border animation
        // Don't delete text, let the loop restart instead
        return
      } else if (isDeleting && currentIndex > 0) {
        // Deleting backward
        currentIndex--
        setTypedText(typingText.slice(0, currentIndex))
        timeoutId = setTimeout(typeText, 30) // Deleting speed (faster)
      } else {
        // Finished deleting, restart typing
        isDeleting = false
        currentIndex = 0
        timeoutId = setTimeout(typeText, 500) // Brief pause before restart
      }
    }

    // Start typing animation
    timeoutId = setTimeout(typeText, 1000) // Initial delay

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [showButton])

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="w-full pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Card Container with Fading Image Background */}
          <div className="relative rounded-3xl pt-4 pb-[20rem] overflow-hidden bg-white">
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
            <div className="text-center mb-6 relative z-10 px-12 pt-[8rem]">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {t.hero.title}
              </h2>
              <p className="text-xl text-black font-light max-w-2xl mx-auto mb-6">
                {t.hero.description}
              </p>
              <Link
                href={getLocalizedPath('/request-for-quote', language)}
                className="inline-block bg-green-600 text-white hover:bg-green-700 px-10 py-3 rounded-full font-semibold text-lg transition-colors duration-200"
              >
                {t.hero.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16">
            {t.howItWorks.title}
          </h2>
          <div className="space-y-12 md:space-y-24">
            {/* Steps 1-3 in a row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {/* Step 1 */}
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.howItWorks.step1.title}</h3>
                <p className="text-black font-light">
                  {t.howItWorks.step1.description}
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.howItWorks.step2.title}</h3>
                <p className="text-black font-light">
                  {t.howItWorks.step2.description}
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.howItWorks.step3.title}</h3>
                <p className="text-black font-light">
                  {t.howItWorks.step3.description}
                </p>
              </div>
            </div>

            {/* Steps 4-5 in a row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-4xl mx-auto">
              {/* Step 4 */}
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">4</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.howItWorks.step4.title}</h3>
                <p className="text-black font-light">
                  {t.howItWorks.step4.description}
                </p>
              </div>

              {/* Step 5 */}
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">5</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t.howItWorks.step5.title}</h3>
                <p className="text-black font-light">
                  {t.howItWorks.step5.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Windows 11 Wallpaper Card Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div ref={cardRef} className="bg-white rounded-3xl relative">
            <img 
              src="/windows11_wallpaper.jpg" 
              alt="Windows 11 Wallpaper" 
              className="w-full h-auto rounded-3xl max-h-[700px] object-cover"
            />
            {/* Step 1: Title at top of card */}
            {currentStep === 1 && (
              <div 
                className={`absolute top-20 left-1/2 w-full max-w-2xl px-4 z-10 transition-all duration-500 ${showTitle && !hideToLeft ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: hideToLeft 
                    ? 'translate(-150%, 0)' 
                    : !showTitle
                      ? 'translate(-50%, -100px)'
                      : 'translate(-50%, 0)'
                }}
              >
                <h3 className="text-white text-4xl md:text-5xl font-bold text-center">
                  1. Tee tarjouspyyntö
                </h3>
              </div>
            )}
            {/* Step 1: Glassmorphic Text Input Field */}
            {currentStep === 1 && (
              <div 
                className={`absolute top-1/2 left-1/2 w-full max-w-2xl px-4 z-10 transition-all duration-500 ${showInputField && !hideToLeft ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: hideToLeft 
                    ? 'translate(-150%, -50%)' 
                    : showInputField 
                      ? 'translate(-50%, -50%)' 
                      : 'translate(-50%, 200px)'
                }}
              >
              <textarea
                value={typedText}
                readOnly
                tabIndex={-1}
                rows={4}
                className="w-full px-8 py-6 text-lg rounded-2xl text-white placeholder-gray-300 font-light focus:outline-none cursor-default pointer-events-none transition-all duration-300 resize-none"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(8px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(8px) saturate(180%)',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)',
                }}
              />
              {/* Submit Button */}
              <div 
                className={`mt-4 flex justify-end transition-all duration-500 ${showButton ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: showButton 
                    ? 'translateY(0)' 
                    : 'translateY(50px)'
                }}
              >
                <div className="relative inline-block">
                  {showBorderAnimation && buttonSize.width > 0 && buttonSize.height > 0 && (() => {
                    const borderOffset = 6 // Distance outside the button
                    const outerWidth = buttonSize.width + (borderOffset * 2)
                    const outerHeight = buttonSize.height + (borderOffset * 2)
                    const perimeter = Math.ceil(2 * outerWidth + (Math.PI - 2) * outerHeight)
                    const rx = outerHeight / 2
                    const maxLineLength = 60 // Fixed maximum length of the line
                    
                    return (
                      <svg
                        className="absolute pointer-events-none"
                        style={{ 
                          width: outerWidth + 4,
                          height: outerHeight + 4,
                          top: -borderOffset - 2,
                          left: -borderOffset - 2,
                        } as React.CSSProperties}
                        viewBox={`0 0 ${outerWidth + 4} ${outerHeight + 4}`}
                      >
                        <style>{`
                          @keyframes borderCircle-${perimeter} {
                            0% {
                              stroke-dasharray: 0 ${perimeter + maxLineLength};
                              stroke-dashoffset: 0;
                            }
                            10% {
                              stroke-dasharray: ${maxLineLength} ${perimeter};
                              stroke-dashoffset: 0;
                            }
                            80% {
                              stroke-dasharray: ${maxLineLength} ${perimeter};
                              stroke-dashoffset: -${perimeter};
                            }
                            100% {
                              stroke-dasharray: 0 ${perimeter + maxLineLength};
                              stroke-dashoffset: -${perimeter};
                            }
                          }
                        `}</style>
                        <rect
                          x="2"
                          y="2"
                          width={outerWidth}
                          height={outerHeight}
                          rx={rx}
                          ry={rx}
                          fill="none"
                          stroke="white"
                          strokeWidth="2.5"
                          strokeDasharray={`0 ${perimeter + maxLineLength}`}
                          strokeDashoffset={0}
                          style={{
                            animation: `borderCircle-${perimeter} 1.8s linear forwards`,
                          }}
                        />
                      </svg>
                    )
                  })()}
                  <button
                    ref={buttonRef}
                    disabled
                    tabIndex={-1}
                    className={`bg-white text-gray-900 px-6 py-2.5 rounded-full font-semibold text-base transition-all duration-200 cursor-default pointer-events-none relative ${
                      buttonClicked ? 'scale-90' : 'scale-100'
                    }`}
                    style={{
                      boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    Lähetä
                  </button>
                </div>
              </div>
              </div>
            )}
            
            {/* Step 2: Title */}
            {currentStep === 2 && (
              <div 
                className={`absolute top-20 left-1/2 w-full max-w-2xl px-4 z-10 transition-all duration-500 ${showStep2Title && !hideStep2ToLeft ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: hideStep2ToLeft 
                    ? 'translate(-150%, 0)' 
                    : showStep2Title 
                      ? 'translate(-50%, 0)' 
                      : 'translate(-50%, -100px)'
                }}
              >
                <h3 className="text-white text-4xl md:text-5xl font-bold text-center">
                  2. Markkinakartoitus
                </h3>
              </div>
            )}
            
            {/* Step 2: Map Image */}
            {currentStep === 2 && (
              <div 
                className={`absolute top-3/4 left-1/2 w-full max-w-2xl px-4 z-10 transition-all duration-500 ${showStep2Image && !hideStep2ToLeft ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: hideStep2ToLeft 
                    ? 'translate(-150%, -330px)' 
                    : showStep2Image 
                      ? 'translate(-50%, -330px)' 
                      : 'translate(-50%, 200px)'
                }}
              >
                <div className="relative w-full mx-auto">
                  <img 
                    src="/map.png" 
                    alt="Market Map" 
                    className="w-full h-auto rounded-2xl"
                  />
                  {/* Map Pins */}
                  {showStep2Image && (
                    <>
                      {/* Pin 1 */}
                      <div 
                        className="absolute transition-all duration-500"
                        style={{
                          top: '28%',
                          left: '20%',
                          transform: 'translate(-50%, -100%)',
                          animation: 'pinAppear 0.5s ease-out 0.7s both'
                        }}
                      >
                        <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 0C5.373 0 0 5.373 0 12C0 19.5 12 32 12 32C12 32 24 19.5 24 12C24 5.373 18.627 0 12 0Z" fill="#DC2626"/>
                          <circle cx="12" cy="12" r="5" fill="#1F2937"/>
                        </svg>
                      </div>
                      {/* Company Box 1 */}
                      <div 
                        className="absolute"
                        style={{
                          top: '28%',
                          left: '20%',
                          transform: 'translate(-50%, calc(-100% - 45px))',
                          animation: 'priceBoxAppear 0.5s ease-out 0.9s both'
                        }}
                      >
                        <div className="bg-white rounded-lg px-3 py-2 shadow-lg border border-gray-200">
                          <span className="text-gray-900 font-semibold text-sm whitespace-nowrap">Viherpeikko</span>
                        </div>
                      </div>
                      {/* Pin 2 */}
                      <div 
                        className="absolute transition-all duration-500"
                        style={{
                          top: '45%',
                          left: '55%',
                          transform: 'translate(-50%, -100%)',
                          animation: 'pinAppear 0.5s ease-out 0.9s both'
                        }}
                      >
                        <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 0C5.373 0 0 5.373 0 12C0 19.5 12 32 12 32C12 32 24 19.5 24 12C24 5.373 18.627 0 12 0Z" fill="#DC2626"/>
                          <circle cx="12" cy="12" r="5" fill="#1F2937"/>
                        </svg>
                      </div>
                      {/* Company Box 2 */}
                      <div 
                        className="absolute"
                        style={{
                          top: '45%',
                          left: '55%',
                          transform: 'translate(-50%, calc(-100% - 45px))',
                          animation: 'priceBoxAppear 0.5s ease-out 1.1s both'
                        }}
                      >
                        <div className="bg-white rounded-lg px-3 py-2 shadow-lg border border-gray-200">
                          <span className="text-gray-900 font-semibold text-sm whitespace-nowrap">Puutarharakennus Kivinen</span>
                        </div>
                      </div>
                      {/* Pin 3 */}
                      <div 
                        className="absolute transition-all duration-500"
                        style={{
                          top: '60%',
                          left: '25%',
                          transform: 'translate(-50%, -100%)',
                          animation: 'pinAppear 0.5s ease-out 1.1s both'
                        }}
                      >
                        <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 0C5.373 0 0 5.373 0 12C0 19.5 12 32 12 32C12 32 24 19.5 24 12C24 5.373 18.627 0 12 0Z" fill="#DC2626"/>
                          <circle cx="12" cy="12" r="5" fill="#1F2937"/>
                        </svg>
                      </div>
                      {/* Company Box 3 */}
                      <div 
                        className="absolute"
                        style={{
                          top: '60%',
                          left: '25%',
                          transform: 'translate(-50%, calc(-100% - 45px))',
                          animation: 'priceBoxAppear 0.5s ease-out 1.3s both'
                        }}
                      >
                        <div className="bg-white rounded-lg px-3 py-2 shadow-lg border border-gray-200">
                          <span className="text-gray-900 font-semibold text-sm whitespace-nowrap">Kivikko & Kasvi</span>
                        </div>
                      </div>
                      {/* Pin 4 */}
                      <div 
                        className="absolute transition-all duration-500"
                        style={{
                          top: '27%',
                          left: '80%',
                          transform: 'translate(-50%, -100%)',
                          animation: 'pinAppear 0.5s ease-out 1.3s both'
                        }}
                      >
                        <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 0C5.373 0 0 5.373 0 12C0 19.5 12 32 12 32C12 32 24 19.5 24 12C24 5.373 18.627 0 12 0Z" fill="#DC2626"/>
                          <circle cx="12" cy="12" r="5" fill="#1F2937"/>
                        </svg>
                      </div>
                      {/* Company Box 4 */}
                      <div 
                        className="absolute"
                        style={{
                          top: '27%',
                          left: '80%',
                          transform: 'translate(-50%, calc(-100% - 45px))',
                          animation: 'priceBoxAppear 0.5s ease-out 1.5s both'
                        }}
                      >
                        <div className="bg-white rounded-lg px-3 py-2 shadow-lg border border-gray-200">
                          <span className="text-gray-900 font-semibold text-sm whitespace-nowrap">Katrinkukka Helsinki</span>
                        </div>
                      </div>
                      {/* Pin 5 */}
                      <div 
                        className="absolute transition-all duration-500"
                        style={{
                          top: '80%',
                          left: '80%',
                          transform: 'translate(-50%, -100%)',
                          animation: 'pinAppear 0.5s ease-out 1.5s both'
                        }}
                      >
                        <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 0C5.373 0 0 5.373 0 12C0 19.5 12 32 12 32C12 32 24 19.5 24 12C24 5.373 18.627 0 12 0Z" fill="#DC2626"/>
                          <circle cx="12" cy="12" r="5" fill="#1F2937"/>
                        </svg>
                      </div>
                      {/* Company Box 5 */}
                      <div 
                        className="absolute"
                        style={{
                          top: '80%',
                          left: '80%',
                          transform: 'translate(-50%, calc(-100% - 45px))',
                          animation: 'priceBoxAppear 0.5s ease-out 1.7s both'
                        }}
                      >
                        <div className="bg-white rounded-lg px-3 py-2 shadow-lg border border-gray-200">
                          <span className="text-gray-900 font-semibold text-sm whitespace-nowrap">Piharakennus Laakso</span>
                        </div>
                      </div>
                      {/* Pin 6 */}
                      <div 
                        className="absolute transition-all duration-500"
                        style={{
                          top: '90%',
                          left: '40%',
                          transform: 'translate(-50%, -100%)',
                          animation: 'pinAppear 0.5s ease-out 1.7s both'
                        }}
                      >
                        <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 0C5.373 0 0 5.373 0 12C0 19.5 12 32 12 32C12 32 24 19.5 24 12C24 5.373 18.627 0 12 0Z" fill="#DC2626"/>
                          <circle cx="12" cy="12" r="5" fill="#1F2937"/>
                        </svg>
                      </div>
                      {/* Company Box 6 */}
                      <div 
                        className="absolute"
                        style={{
                          top: '90%',
                          left: '40%',
                          transform: 'translate(-50%, calc(-100% - 45px))',
                          animation: 'priceBoxAppear 0.5s ease-out 1.9s both'
                        }}
                      >
                        <div className="bg-white rounded-lg px-3 py-2 shadow-lg border border-gray-200">
                          <span className="text-gray-900 font-semibold text-sm whitespace-nowrap">Vihertekniikka Suomi</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
            
            {/* Step 3: Title */}
            {currentStep === 3 && (
              <div 
                className={`absolute top-20 left-1/2 w-full max-w-2xl px-4 z-10 transition-all duration-500 ${showStep3Title && !hideStep3ToLeft ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: hideStep3ToLeft 
                    ? 'translate(-150%, 0)' 
                    : showStep3Title 
                      ? 'translate(-50%, 0)' 
                      : 'translate(-50%, -100px)'
                }}
              >
                <h3 className="text-white text-4xl md:text-5xl font-bold text-center whitespace-nowrap">
                  3. Automaattinen kilpailutus
                </h3>
              </div>
            )}
            
            {/* Step 3: Seller Images */}
            {currentStep === 3 && (
              <div 
                className={`absolute top-1/2 left-1/2 z-10 transition-all duration-500 ${showStep3Images && !hideStep3ToLeft ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: hideStep3ToLeft 
                    ? 'translate(150%, -50%)' 
                    : showStep3Images
                      ? 'translate(20%, -50%)'
                      : 'translate(20%, -50%) translateX(100px)'
                }}
              >
                <div className="flex flex-col gap-4">
                  {[
                    { color: 'green', label: 'Seller A' },
                    { color: 'yellow', label: 'Seller B' },
                    { color: 'red', label: 'Seller C' }
                  ].map((seller, index) => (
                    <div
                      key={index}
                      className={`transition-all duration-500 ${showStep3Images ? 'opacity-100' : 'opacity-0'}`}
                      style={{
                        transform: showStep3Images 
                          ? 'translateX(0) scale(1)' 
                          : 'translateX(50px) scale(0.8)',
                        transitionDelay: `${index * 150}ms`
                      }}
                    >
                      <img 
                        src={`/seller_${seller.color}_transparent.png`}
                        alt={seller.label}
                        className="w-40 h-40 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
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
            <div className="text-center mb-6 relative z-10 px-12 md:px-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t.testimonials.title}
              </h2>
              <p className="text-lg text-black font-light max-w-2xl mx-auto mb-20">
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
                      width: `${CARD_WIDTH}px`,
                      height: '245px'
                    }}
                  >
                    <div className="bg-white/25 backdrop-blur-lg rounded-2xl p-6 border border-white/30 h-full flex flex-col transition-colors duration-300 hover:bg-white/30">
                      <div className="text-6xl text-white/70 leading-none -mb-4">〞</div>
                      <p className="text-white mb-6 leading-relaxed italic flex-grow">
                        {testimonial.text}
                      </p>
                      <p className="text-white leading-relaxed">– {testimonial.name}</p>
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t.whyUs.title}
          </h2>
          <p className="text-lg text-black font-light mx-auto mb-6">
            {t.whyUs.description}
          </p>
          <Link
            href={getLocalizedPath('/request-for-quote', language)}
            className="inline-block bg-green-600 text-white hover:bg-green-700 px-10 py-3 rounded-full font-semibold text-lg transition-colors duration-200"
          >
            {t.whyUs.cta}
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
