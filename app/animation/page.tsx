'use client'

import { useRef, useEffect, useState } from 'react'

export default function AnimationPage() {
  // Typing animation state
  const [typedText, setTypedText] = useState('')
  const [buttonClicked, setButtonClicked] = useState(false)
  const [showBorderAnimation, setShowBorderAnimation] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [buttonSize, setButtonSize] = useState({ width: 0, height: 0 })
  const [showWelcome, setShowWelcome] = useState(false)
  const [hideWelcomeToLeft, setHideWelcomeToLeft] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const [showInputField, setShowInputField] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const [hideToLeft, setHideToLeft] = useState(false)
  const [currentStep, setCurrentStep] = useState(0) // Track which step we're on (0 = welcome)
  const [showStep2Title, setShowStep2Title] = useState(false)
  const [showStep2Image, setShowStep2Image] = useState(false)
  const [hideStep2ToLeft, setHideStep2ToLeft] = useState(false)
  const [showStep3Title, setShowStep3Title] = useState(false)
  const [hideStep3ToLeft, setHideStep3ToLeft] = useState(false)
  const [showStep3Images, setShowStep3Images] = useState(false)
  const [showStep4Title, setShowStep4Title] = useState(false)
  const [hideStep4ToLeft, setHideStep4ToLeft] = useState(false)
  const [showStep4Table, setShowStep4Table] = useState(false)
  const [visibleRows, setVisibleRows] = useState<boolean[]>([false, false, false, false, false]) // 4 rows + footer
  const [rowScales, setRowScales] = useState<number[]>([1, 1, 1, 1, 1]) // Scale for each row
  const [showStep5Title, setShowStep5Title] = useState(false)
  const [hideStep5ToLeft, setHideStep5ToLeft] = useState(false)
  const [showStep5Button, setShowStep5Button] = useState(false)
  const [buttonClickScale, setButtonClickScale] = useState(1)
  const [showStep6, setShowStep6] = useState(false)
  const [hideStep6ToLeft, setHideStep6ToLeft] = useState(false)
  const [showFireworks, setShowFireworks] = useState(false)
  const [priceAnimationScale, setPriceAnimationScale] = useState(1)
  const [showStep3Document, setShowStep3Document] = useState(false)
  const [activePrices, setActivePrices] = useState<Array<{id: number, seller: 'green' | 'yellow' | 'red', price: number, y: number, opacity: number}>>([])
  const [lowestPrice, setLowestPrice] = useState<number | null>(null)
  const priceIdCounter = useRef(0)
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

  // Measure button size for border animation
  useEffect(() => {
    if (buttonRef.current && showBorderAnimation) {
      const rect = buttonRef.current.getBoundingClientRect()
      setButtonSize({ width: rect.width, height: rect.height })
    }
  }, [showBorderAnimation])

  // Price throwing animation for step 3
  useEffect(() => {
    if (!showStep3Images || currentStep !== 3) {
      setActivePrices([])
      setLowestPrice(null)
      return
    }

    // Price sequence in order
    const initialDelay = 1000 // Delay before first price is thrown
    const priceSequence: Array<{seller: 'green' | 'yellow' | 'red', price: number, delay: number}> = [
      { seller: 'green', price: 8100, delay: 800 },
      { seller: 'yellow', price: 5700, delay: 3000 },
      { seller: 'red', price: 6300, delay: 5200 },
      { seller: 'green', price: 5500, delay: 7400 },
      { seller: 'red', price: 5400, delay: 9600 },
      { seller: 'yellow', price: 5400, delay: 11800 },
      { seller: 'green', price: 5300, delay: 14000 },
    ]

    const timeouts: NodeJS.Timeout[] = []

    priceSequence.forEach((item) => {
      const timeout = setTimeout(() => {
        const id = priceIdCounter.current++
        const newPrice = {
          id,
          seller: item.seller,
          price: item.price,
          y: 0,
          opacity: 1
        }
        
        setActivePrices(prev => [...prev, newPrice])
        
        // Update lowest price after price reaches the top (after ~1800ms of 2000ms animation)
        const updatePriceTimeout = setTimeout(() => {
          setLowestPrice(prev => prev === null ? item.price : Math.min(prev, item.price))
        }, 1800)
        timeouts.push(updatePriceTimeout)
        
        // Animate price upward and fade out
        requestAnimationFrame(() => {
          const startTime = Date.now()
          const duration = 2000 // 2 seconds
          
          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            
            // Quick fade in (0-10%), full opacity (10-90%), quick fade out (90-100%)
            let opacity = 1
            if (progress < 0.1) {
              opacity = progress / 0.1 // Quick fade in
            } else if (progress >= 0.9) {
              opacity = 1 - ((progress - 0.9) / 0.1) // Quick fade out
            }
            // Otherwise opacity stays at 1 (full intensity period)
            
            setActivePrices(prev => prev.map(p => 
              p.id === id 
                ? { ...p, y: -progress * 200, opacity }
                : p
            ))
            
            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              // Remove price after animation
              setActivePrices(prev => prev.filter(p => p.id !== id))
            }
          }
          
          animate()
        })
      }, initialDelay + item.delay)
      
      timeouts.push(timeout)
    })

    return () => {
      timeouts.forEach(clearTimeout)
    }
  }, [showStep3Images, currentStep])

  // Animate price when it updates
  useEffect(() => {
    if (lowestPrice === null || currentStep !== 3) {
      setPriceAnimationScale(1)
      return
    }

    // Animate scale: increase then decrease
    setPriceAnimationScale(1.5) // Increase to 1.5x
    const timeout = setTimeout(() => {
      setPriceAnimationScale(1) // Decrease back to normal
    }, 400) // Animation duration

    return () => {
      clearTimeout(timeout)
    }
  }, [lowestPrice, currentStep])

  // Wave animation for step 4 table rows
  useEffect(() => {
    if (!showStep4Table || currentStep !== 4) {
      setVisibleRows([false, false, false, false, false])
      setRowScales([1, 1, 1, 1, 1])
      return
    }

    // Animate rows appearing one by one with staggered delays
    const timeouts: NodeJS.Timeout[] = []
    const initialDelay = 1000 // Delay before first row appears (after glassmorphic background)
    
    for (let i = 0; i < 5; i++) {
      const baseDelay = initialDelay + (i * 200)
      
      // Show row from top
      const showTimeout = setTimeout(() => {
        setVisibleRows(prev => {
          const newRows = [...prev]
          newRows[i] = true
          return newRows
        })
        
        // Scale up
        setTimeout(() => {
          setRowScales(prev => {
            const newScales = [...prev]
            newScales[i] = 1.2 // Scale up to 120%
            return newScales
          })
          
          // Scale back down to normal
          setTimeout(() => {
            setRowScales(prev => {
              const newScales = [...prev]
              newScales[i] = 1 // Back to normal
              return newScales
            })
          }, 300) // Scale down after 300ms
        }, 100) // Start scaling after row appears
      }, baseDelay)
      
      timeouts.push(showTimeout)
    }

    return () => {
      timeouts.forEach(clearTimeout)
    }
  }, [showStep4Table, currentStep])

  // Welcome and title animation sequence - start immediately
  useEffect(() => {
    // Only use observer for the first round, after that use manual restart logic
    if (hasInitialAnimationRun.current) return

    // Start animation immediately when component mounts
    const startAnimation = () => {
      hasInitialAnimationRun.current = true
      setCurrentStep(0)
      setShowWelcome(true)
      // After welcome is shown, transition to step 1
      setTimeout(() => {
        setHideWelcomeToLeft(true)
        setTimeout(() => {
          setHideWelcomeToLeft(false)
          setShowWelcome(false)
          setCurrentStep(1)
          setTimeout(() => {
            setShowTitle(true)
            setTimeout(() => {
              setShowInputField(true)
              setTimeout(() => {
                setShowButton(true)
              }, 300)
            }, 1000)
          }, 550)
        }, 600)
      }, 3000) // Show welcome for 3 seconds
    }

    // Small delay to ensure component is mounted
    const timer = setTimeout(startAnimation, 100)
    return () => clearTimeout(timer)
  }, [])

  // Typing animation effect
  useEffect(() => {
    if (!showButton) return // Don't start typing until button is visible
    
    const typingText = "Tarvitsen seuraavat materiaalit pihan kunnostukseen: 15 m³ multaa, 300 m² siirtonurmea, 400 noppakiveä ja 200 kpl perennoja."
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
                            // Show document after title appears
                            setTimeout(() => {
                              setShowStep3Document(true)
                              // Show seller images after document appears
                              setTimeout(() => {
                                setShowStep3Images(true)
                              }, 300)
                            }, 500)
                            // After step 3 title is shown, wait then slide left and go to step 4
                            setTimeout(() => {
                              // Hide step 3 to the left
                              setHideStep3ToLeft(true)
                              // After slide-out animation completes, transition to step 4
                              setTimeout(() => {
                                // Reset step 3 states
                                setHideStep3ToLeft(false)
                                setShowStep3Title(false)
                                setShowStep3Document(false)
                                setShowStep3Images(false)
                                setActivePrices([])
                                setLowestPrice(null)
                                setPriceAnimationScale(1)
                                priceIdCounter.current = 0
                                // Transition to step 4
                                setCurrentStep(4)
                                // Wait for transform to complete reset
                                setTimeout(() => {
                                  // Show step 4 title from top
                                  setShowStep4Title(true)
                                  // Show table after title appears
                                  setTimeout(() => {
                                    setShowStep4Table(true)
                                  }, 500)
                                  // After step 4 title is shown, wait then slide left and go to step 5
                                  setTimeout(() => {
                                    // Hide step 4 to the left
                                    setHideStep4ToLeft(true)
                                    // After slide-out animation completes, transition to step 5
                                    setTimeout(() => {
                                      // Reset step 4 states
                                      setHideStep4ToLeft(false)
                                      setShowStep4Title(false)
                                      setShowStep4Table(false)
                                      setVisibleRows([false, false, false, false, false])
                                      setRowScales([1, 1, 1, 1, 1])
                                      // Transition to step 5
                                      setCurrentStep(5)
                                      // Wait for transform to complete reset
                                      setTimeout(() => {
                                        // Show step 5 title from top
                                        setShowStep5Title(true)
                                        // Show button after title appears
                                        setTimeout(() => {
                                          setShowStep5Button(true)
                                          // Animate button click after button appears
                                          setTimeout(() => {
                                            // Shrink button
                                            setButtonClickScale(0.9)
                                            // Expand back
                                            setTimeout(() => {
                                              setButtonClickScale(1)
                                            }, 200) // Shrink duration
                                          }, 1100) // Delay before click animation
                                        }, 1000) // Delay before button appears
                                        // After step 5, wait then slide left and go to step 6
                                        setTimeout(() => {
                                          // Hide step 5 to the left
                                          setHideStep5ToLeft(true)
                                          // After slide-out animation completes, transition to step 6
                                          setTimeout(() => {
                                            // Reset step 5 states
                                            setHideStep5ToLeft(false)
                                            setShowStep5Title(false)
                                            setShowStep5Button(false)
                                            setButtonClickScale(1)
                                            // Transition to step 6
                                            setCurrentStep(6)
                                            // Wait for transform to complete reset
                                            setTimeout(() => {
                                              // Show step 6 with fireworks
                                              setShowStep6(true)
                                              // Start fireworks animation
                                              setTimeout(() => {
                                                setShowFireworks(true)
                                              }, 300)
                                              // After step 6, wait then slide left and restart loop
                                              setTimeout(() => {
                                                // Hide step 6 to the left
                                                setHideStep6ToLeft(true)
                                                // After slide-out animation completes, restart from welcome
                                                setTimeout(() => {
                                                  // Reset all states
                                                  setHideStep6ToLeft(false)
                                                  setShowStep6(false)
                                                  setShowFireworks(false)
                                                  // Restart from welcome step
                                                  setCurrentStep(0)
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
                                                    // Restart the sequence - show welcome first
                                                    setShowWelcome(true)
                                                    setTimeout(() => {
                                                      setHideWelcomeToLeft(true)
                                                      setTimeout(() => {
                                                        setHideWelcomeToLeft(false)
                                                        setShowWelcome(false)
                                                        setCurrentStep(1)
                                                        setTimeout(() => {
                                                          setShowTitle(true)
                                                          setTimeout(() => {
                                                            setShowInputField(true)
                                                            setTimeout(() => {
                                                              setShowButton(true)
                                                            }, 300)
                                                          }, 1000)
                                                        }, 550)
                                                      }, 600)
                                                    }, 3000) // Show welcome for 3 seconds
                                                  }, 550) // Wait for transition to complete (500ms) plus buffer
                                                }, 600) // Wait for slide-out animation to complete
                                              }, 5000) // Wait 5 seconds after fireworks start
                                            }, 550) // Wait for transition to complete (500ms) plus buffer
                                          }, 600) // Wait for slide-out animation to complete
                                        }, 4000) // Wait 4 seconds after button click animation
                                      }, 550) // Wait for transition to complete (500ms) plus buffer
                                    }, 600) // Wait for slide-out animation to complete
                                  }, 10000) // Wait 10 seconds after step 4 title appears
                                }, 550) // Wait for transition to complete (500ms) plus buffer
                              }, 600) // Wait for slide-out animation to complete
                            }, 20000) // Wait 20 seconds after step 3 title appears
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
    <main className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-7xl">
        <div ref={cardRef} className="bg-white rounded-3xl relative">
          <img 
            src="/wallpaper_green.png"
            alt="Wallpaper" 
            className="w-full h-auto rounded-3xl max-h-[700px] object-cover"
          />
          {/* Welcome Step */}
          {currentStep === 0 && (
            <div 
              className={`absolute top-1/2 left-1/2 w-full max-w-4xl px-4 z-10 transition-all duration-500 ${showWelcome && !hideWelcomeToLeft ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: hideWelcomeToLeft 
                  ? 'translate(-150%, -50%)' 
                  : showWelcome 
                    ? 'translate(-50%, -50%)' 
                    : 'translate(-50%, -100px)'
              }}
            >
              <h2 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold text-center">
                Tervetuloa TerraTenderiin!
              </h2>
            </div>
          )}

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
          
          {/* Step 3: Document Box */}
          {currentStep === 3 && (
            <div 
              className={`absolute top-48 left-1/2 z-10 transition-all duration-500 ${showStep3Document && !hideStep3ToLeft ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: hideStep3ToLeft 
                  ? 'translate(-200%, 0)' 
                  : showStep3Document
                    ? 'translate(-50%, 0)'
                    : 'translate(-50%, 100px)'
              }}
            >
              <div
                className="w-[500px] px-6 py-8 rounded-2xl"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(8px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(8px) saturate(180%)',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)',
                }}
              >
                <p className="text-white text-sm font-medium mb-4 text-center">
                  Edullisin hinta: <span 
                    style={{
                      display: 'inline-block',
                      transform: `scale(${priceAnimationScale})`,
                      transition: 'transform 0.3s ease-out'
                    }}
                  >
                    {lowestPrice !== null ? `${lowestPrice}€` : 'N/A'}
                  </span>
                </p>
                <h4 className="text-white text-xl font-semibold mb-6 text-center">Tarjouspyyntö</h4>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-1 bg-white/40 rounded"
                      style={{ width: '100%' }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* Step 3: Seller Images */}
          {currentStep === 3 && (
            <div 
              className={`absolute bottom-20 left-1/2 z-10 transition-all duration-500 ${showStep3Images && !hideStep3ToLeft ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: hideStep3ToLeft 
                  ? 'translate(-150%, 0)' 
                  : showStep3Images
                    ? 'translate(-50%, 0)'
                    : 'translate(-50%, 100px)'
              }}
            >
              <div className="flex flex-row gap-8 items-center justify-center">
                {[
                  { color: 'green', label: 'Seller A' },
                  { color: 'yellow', label: 'Seller B' },
                  { color: 'red', label: 'Seller C' }
                ].map((seller, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-500 ${showStep3Images && !hideStep3ToLeft ? 'opacity-100' : 'opacity-0'}`}
                    style={{
                      transform: showStep3Images 
                        ? 'translateY(0) scale(1)' 
                        : 'translateY(50px) scale(0.8)',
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

          {/* Step 3: Price Animations */}
          {currentStep === 3 && showStep3Images && (
            <div className="absolute bottom-20 left-1/2 z-20 pointer-events-none" style={{ transform: 'translate(-50%, 0)' }}>
              <div className="flex flex-row gap-8 items-center justify-center relative">
                {[
                  { color: 'green', index: 0 },
                  { color: 'yellow', index: 1 },
                  { color: 'red', index: 2 }
                ].map((seller) => {
                  const sellerPrices = activePrices.filter(p => p.seller === seller.color)
                  return (
                    <div key={seller.index} className="relative" style={{ width: '160px', height: '200px' }}>
                      {sellerPrices.map((price) => (
                        <div
                          key={price.id}
                          className="absolute left-1/2 bottom-0 text-white font-semibold text-lg px-3 py-1 rounded-lg"
                          style={{
                            transform: `translate(-50%, ${price.y}px)`,
                            opacity: price.opacity,
                            backgroundColor: 'rgba(255, 255, 255, 0.3)',
                            backdropFilter: 'blur(8px) saturate(180%)',
                            WebkitBackdropFilter: 'blur(8px) saturate(180%)',
                            border: '1px solid rgba(255, 255, 255, 0.5)',
                            boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.15)',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {price.price}€
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 4: Title */}
          {currentStep === 4 && (
            <div 
              className={`absolute top-20 left-1/2 w-full max-w-2xl px-4 z-10 transition-all duration-500 ${showStep4Title && !hideStep4ToLeft ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: hideStep4ToLeft 
                  ? 'translate(-150%, 0)' 
                  : showStep4Title 
                    ? 'translate(-50%, 0)' 
                    : 'translate(-50%, -100px)'
              }}
            >
              <h3 className="text-white text-4xl md:text-5xl font-bold text-center whitespace-nowrap">
                4. Vertailuraportti
              </h3>
            </div>
          )}

          {/* Step 4: Table */}
          {currentStep === 4 && (
            <div 
              className={`absolute top-52 left-1/2 z-10 transition-all duration-500 ${showStep4Table && !hideStep4ToLeft ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: hideStep4ToLeft 
                  ? 'translate(-150%, 0)' 
                  : showStep4Table
                    ? 'translate(-50%, 0)'
                    : 'translate(-50%, 100px)'
              }}
            >
              <div
                className="px-6 py-8 rounded-2xl"
                style={{
                  width: '57vw',
                  maxWidth: '1000px',
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(8px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(8px) saturate(180%)',
                  border: '1px solid rgba(255, 255, 255, 0.5)',
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)',
                }}
              >
                <h4 className="text-white text-2xl font-semibold mb-2 text-center">Optimoitu tarjous</h4>
                
                <div className="overflow-x-auto overflow-y-auto hide-scrollbar">
                  <table className="w-full text-white text-sm">
                    <thead>
                      <tr className="border-b border-white/30">
                        <th className="text-left py-3 px-4 font-semibold">TUOTE</th>
                        <th className="text-left py-3 px-4 font-semibold">MÄÄRÄ</th>
                        <th className="text-left py-3 px-4 font-semibold">YRITYS</th>
                        <th className="text-right py-3 px-4 font-semibold">HINTA/YKSIKKÖ</th>
                        <th className="text-right py-3 px-4 font-semibold">TOIMITUS</th>
                        <th className="text-left py-3 px-4 font-semibold">TOIMITUSPÄIVÄ</th>
                        <th className="text-right py-3 px-4 font-semibold">YHTEENSÄ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr 
                        className="border-b border-white/20 transition-all duration-500"
                        style={{
                          opacity: visibleRows[0] ? 1 : 0,
                          transform: visibleRows[0] 
                            ? `translateY(0) scale(${rowScales[0]})` 
                            : 'translateY(-50px) scale(1)',
                          transformOrigin: 'center'
                        }}
                      >
                        <td className="py-3 px-4">Multa</td>
                        <td className="py-3 px-4">15 m³</td>
                        <td className="py-3 px-4">Yritys A</td>
                        <td className="py-3 px-4 text-right">48,00 €</td>
                        <td className="py-3 px-4 text-right">45,00 €</td>
                        <td className="py-3 px-4">17.2.2026</td>
                        <td className="py-3 px-4 text-right font-semibold">765,00 €</td>
                      </tr>
                      <tr 
                        className="border-b border-white/20 transition-all duration-500"
                        style={{
                          opacity: visibleRows[1] ? 1 : 0,
                          transform: visibleRows[1] 
                            ? `translateY(0) scale(${rowScales[1]})` 
                            : 'translateY(-50px) scale(1)',
                          transformOrigin: 'center'
                        }}
                      >
                        <td className="py-3 px-4">Siirtonurmi</td>
                        <td className="py-3 px-4">300 m²</td>
                        <td className="py-3 px-4">Yritys A</td>
                        <td className="py-3 px-4 text-right">5,00 €</td>
                        <td className="py-3 px-4 text-right">450,00 €</td>
                        <td className="py-3 px-4">21.2.2026</td>
                        <td className="py-3 px-4 text-right font-semibold">1 950,00 €</td>
                      </tr>
                      <tr 
                        className="border-b border-white/20 transition-all duration-500"
                        style={{
                          opacity: visibleRows[2] ? 1 : 0,
                          transform: visibleRows[2] 
                            ? `translateY(0) scale(${rowScales[2]})` 
                            : 'translateY(-50px) scale(1)',
                          transformOrigin: 'center'
                        }}
                      >
                        <td className="py-3 px-4">Noppakivet</td>
                        <td className="py-3 px-4">400 kpl</td>
                        <td className="py-3 px-4">Yritys B</td>
                        <td className="py-3 px-4 text-right">3,50 €</td>
                        <td className="py-3 px-4 text-right">45,00 €</td>
                        <td className="py-3 px-4">14.2.2026</td>
                        <td className="py-3 px-4 text-right font-semibold">1 445,00 €</td>
                      </tr>
                      <tr 
                        className="border-b border-white/20 transition-all duration-500"
                        style={{
                          opacity: visibleRows[3] ? 1 : 0,
                          transform: visibleRows[3] 
                            ? `translateY(0) scale(${rowScales[3]})` 
                            : 'translateY(-50px) scale(1)',
                          transformOrigin: 'center'
                        }}
                      >
                        <td className="py-3 px-4">Perennat</td>
                        <td className="py-3 px-4">200 kpl</td>
                        <td className="py-3 px-4">Yritys C</td>
                        <td className="py-3 px-4 text-right">6,00 €</td>
                        <td className="py-3 px-4 text-right">60,00 €</td>
                        <td className="py-3 px-4">22.2.2026</td>
                        <td className="py-3 px-4 text-right font-semibold">1 260,00 €</td>
                      </tr>
                    </tbody>
                    <tfoot>
                      <tr 
                        className="border-t-2 border-white/40 transition-all duration-500"
                        style={{
                          opacity: visibleRows[4] ? 1 : 0,
                          transform: visibleRows[4] 
                            ? `translateY(0) scale(${rowScales[4]})` 
                            : 'translateY(-50px) scale(1)',
                          transformOrigin: 'center'
                        }}
                      >
                        <td colSpan={6} className="py-4 px-4 text-right font-bold text-lg">Loppusumma:</td>
                        <td className="py-4 px-4 text-right font-bold text-xl">5 420,00 €</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Title */}
          {currentStep === 5 && (
            <div 
              className={`absolute top-20 left-1/2 w-full max-w-2xl px-4 z-10 transition-all duration-500 ${showStep5Title && !hideStep5ToLeft ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: hideStep5ToLeft 
                  ? 'translate(-150%, 0)' 
                  : showStep5Title 
                    ? 'translate(-50%, 0)' 
                    : 'translate(-50%, -100px)'
              }}
            >
              <h3 className="text-white text-4xl md:text-5xl font-bold text-center whitespace-nowrap">
                5. Yksi maksu
              </h3>
            </div>
          )}

          {/* Step 5: Button */}
          {currentStep === 5 && (
            <div 
              className={`absolute top-1/2 left-1/2 z-10 transition-all duration-500 ${showStep5Button && !hideStep5ToLeft ? 'opacity-100' : 'opacity-0'}`}
              style={{
                transform: hideStep5ToLeft 
                  ? 'translate(-300%, -50%)' 
                  : showStep5Button
                    ? 'translate(-50%, -50%)'
                    : 'translate(-50%, 100px)'
              }}
            >
              <button
                className="px-12 py-6 bg-white text-black font-semibold text-xl rounded-full hover:bg-green-50 transition-all duration-200 shadow-lg"
                style={{
                  transform: `scale(${buttonClickScale})`,
                  transition: 'transform 0.2s ease-out'
                }}
              >
                Osta tämä tarjous
              </button>
            </div>
          )}

          {/* Step 6: Text and Fireworks Animation */}
          {currentStep === 6 && (
            <>
              {/* Step 6: Text */}
              <div 
                className={`absolute top-1/2 left-1/2 z-30 transition-all duration-500 ${showStep6 && !hideStep6ToLeft ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: hideStep6ToLeft 
                    ? 'translate(-150%, -50%)' 
                    : showStep6
                      ? 'translate(-50%, -50%)'
                      : 'translate(-50%, 0)',
                  pointerEvents: 'none'
                }}
              >
                <div className="text-center">
                  <h2 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                    TerraTender
                  </h2>
                  <p className="text-white text-2xl md:text-3xl font-light">
                    Tee viheralan hankinnat fiksummin
                  </p>
                </div>
              </div>

              {/* Step 6: Fireworks */}
              <div 
                className={`absolute top-1/2 left-1/2 z-20 transition-all duration-500 ${showStep6 && !hideStep6ToLeft ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  transform: hideStep6ToLeft 
                    ? 'translate(-150%, -50%)' 
                    : showStep6
                      ? 'translate(-50%, -50%)'
                      : 'translate(-50%, 0)',
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none'
                }}
              >
              {showFireworks && (
                <>
                  {/* Generate multiple firework particles */}
                  {Array.from({ length: 120 }).map((_, i) => {
                    const angle = (i / 80) * 360
                    const distance = 150 + (i % 4) * 40
                    const x = Math.cos((angle * Math.PI) / 180) * distance
                    const y = Math.sin((angle * Math.PI) / 180) * distance
                    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE']
                    const color = colors[i % colors.length]
                    const delay = (i % 5) * 0.2
                    
                    return (
                      <div
                        key={i}
                        className="firework-particle"
                        style={{
                          '--x': `${x}px`,
                          '--y': `${y}px`,
                          backgroundColor: color,
                          left: '50%',
                          top: '50%',
                          animationDelay: `${delay}s`,
                          boxShadow: `0 0 10px ${color}, 0 0 20px ${color}`
                        } as React.CSSProperties & { '--x': string; '--y': string }}
                      />
                    )
                  })}
                </>
              )}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  )
}

