'use client'

import { useState, useEffect } from 'react'

export default function PitchDeckPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const totalSlides = 12

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'garden') {
      setIsAuthenticated(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  const slideTitles = [
    'Intro',
    'Problem',
    'Solution',
    'Market Size',
    'Business Model',
    'Team',
    'Competition',
    'Traction',
    'GTM',
    'Projections',
    'Our Ask',
    'Use of Funds'
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  // Keyboard navigation
  useEffect(() => {
    if (!isAuthenticated) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        nextSlide()
      } else if (e.key === 'ArrowLeft') {
        prevSlide()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAuthenticated])

  // Login screen
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center p-8">
        <form onSubmit={handleLogin} className="flex flex-col items-center gap-6">
          <h1 className="text-2xl md:text-3xl font-light text-white mb-4">Pitch Deck</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="bg-transparent border border-white/60 hover:border-white focus:border-white rounded-lg px-4 py-3 text-white placeholder-white/40 outline-none transition-all duration-200 w-64 text-center"
          />
          {error && (
            <p className="text-red-400 text-sm">Incorrect password</p>
          )}
          <button
            type="submit"
            className="border border-white/60 hover:border-white text-white rounded-full px-8 py-2 transition-all duration-200"
          >
            Access
          </button>
        </form>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-8 relative">
      {/* Main Content Container - wraps slide and mini cards */}
      <div className="w-full max-w-7xl relative flex flex-col items-center">
        {/* Slide Container */}
        <div className="w-full h-[80vh] relative overflow-hidden bg-black">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="group absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 backdrop-blur-md bg-white/5 border border-white/20 hover:border-white rounded-full p-3 transition-all duration-200 shadow-[inset_0_3px_6px_rgba(0,0,0,0.4),0_3px_6px_rgba(0,0,0,0.4)] hover:shadow-[inset_0_3px_6px_rgba(255,255,255,0.2),0_6px_12px_rgba(0,0,0,0.5)]"
            aria-label="Previous slide"
          >
            <svg
              className="w-6 h-6 text-white/60 group-hover:text-white transition-colors duration-200 overflow-visible group-hover:-translate-x-1.5 transition-transform duration-200 ease-out"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
              <line
                x1="8"
                y1="12"
                x2="28"
                y2="12"
                strokeLinecap="round"
                strokeWidth={2}
                className="[stroke-dasharray:20] [stroke-dashoffset:20] group-hover:[stroke-dashoffset:0] transition-all duration-300 ease-out"
              />
            </svg>
          </button>
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* Slide 1: Intro */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col items-center justify-center">
              <img src="/favicon.ico" alt="TerraTender" className="w-12 h-12 mb-4" />
              <h1 className="text-5xl md:text-6xl font-normal text-white mb-4 text-center">TerraTender</h1>
              <p className="text-xl md:text-2xl font-light text-white mb-4 text-center italic opacity-60">Landscape procurement with one click</p>
              <a 
                href="/en/demo" 
                className="inline-block text-white border border-white/60 hover:border-white rounded-full px-6 py-2 text-center text-lg md:text-xl transition-all duration-200"
              >
                Try the demo
              </a>
            </div>
          </div>

          {/* Slide 2: Problem */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Problem</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-6xl mx-auto w-full">
                  <p className="text-2xl md:text-3xl font-light text-white text-center mb-8"><strong className="font-normal">Buying and selling landscape services sucks</strong></p>
                  <div className="flex justify-center items-stretch gap-6">
                    {/* Expensive */}
                    <div className="flex flex-col items-center w-[235px]">
                      <p className="text-3xl md:text-4xl mb-3">💰</p>
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full w-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Expensive</p>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Chained contracting</li>
                            <li>No price comparison</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    {/* Painful */}
                    <div className="relative flex flex-col items-center w-[235px] group">
                      <p className="text-3xl md:text-4xl mb-3">😡</p>
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full w-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none rounded-2xl"></div>
                        <div className="relative z-10 w-full">
                          <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Painful</p>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white/60 text-left pl-4">
                            <li>Google search hunting</li>
                            <li className="relative">
                              Multiple RFQs
                              {/* Tooltip bubble */}
                              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 pointer-events-none">
                                <div className="absolute left-1/2 -translate-x-1/2 -top-1 w-2 h-2 bg-white rotate-45"></div>
                                <div className="bg-white text-black text-sm font-medium px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                                  Request for Quote
                                </div>
                              </div>
                            </li>
                            <li>Email hell</li>
                            <li>Excel hell</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    {/* Fragmented */}
                    <div className="flex flex-col items-center w-[235px]">
                      <p className="text-3xl md:text-4xl mb-3">⛓️‍💥</p>
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full w-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Fragmented</p>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Hidden suppliers</li>
                            <li>Hidden buyers</li>
                            <li>Word-of-mouth bias</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3: Solution */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Solution</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-6xl mx-auto w-full">
                  <p className="text-2xl md:text-3xl font-light text-white text-center mb-8"><strong className="font-normal">A marketplace with automated bidding</strong></p>
                  <div className="flex justify-center items-stretch gap-6">
                    {/* Step 1 */}
                    <div className="relative flex flex-col items-center w-[260px] group/request">
                      <img src="/step_1.png" alt="Step 1" className="w-14 h-auto mb-3 rounded-lg" />
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full w-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Request</p>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white/60 text-left pl-4">
                            <li className="relative">
                              Only 1 RFQ is needed
                              {/* Tooltip bubble */}
                              <div className="absolute top-full -left-2 mt-2 opacity-0 group-hover/request:opacity-100 transition-opacity duration-200 z-50 pointer-events-none">
                                <div className="absolute left-1/2 -translate-x-1/2 -top-1 w-2 h-2 bg-white rotate-45"></div>
                                <div className="bg-white text-black text-sm font-medium px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                                  Request for Quote
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                      {/* Arrow after Step 1 */}
                      <div className="absolute right-[-12px] top-1/2 translate-x-1/2 -translate-y-1/2 z-20">
                        <div className="border border-white/20 rounded-full p-3 flex items-center justify-center relative overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.2)]" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%), black' }}>
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                          <svg className="w-6 h-6 text-white relative z-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    {/* Step 3 */}
                    <div className="relative flex flex-col items-center w-[260px]">
                      <img src="/step_3.png" alt="Step 3" className="w-14 h-auto mb-3 rounded-lg" />
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full w-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Review</p>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Multiple quotes</li>
                            <li>Negotiated prices</li>
                            <li>Cost-optimized bundling</li>
                          </ul>
                        </div>
                      </div>
                      {/* Arrow after Step 3 */}
                      <div className="absolute right-[-12px] top-1/2 translate-x-1/2 -translate-y-1/2 z-20">
                        <div className="border border-white/20 rounded-full p-3 flex items-center justify-center relative overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.2)]" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%), black' }}>
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                          <svg className="w-6 h-6 text-white relative z-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    {/* Step 5 */}
                    <div className="flex flex-col items-center w-[260px]">
                      <img src="/step_5.png" alt="Step 5" className="w-14 h-auto mb-3 rounded-lg" />
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full w-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Pay</p>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Only 1 payment is needed</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm md:text-sm font-light text-white text-center mt-8">
                    <span className="opacity-60">See more from the </span><a href="/en/demo#how-it-works" className="underline opacity-60 hover:opacity-100 hover:text-white">demo</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 4: Market Size */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Market Size</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-4xl mx-auto w-full">
                  <div className="flex gap-4 justify-center items-start mb-8">
                    <div className="flex flex-col items-center w-[240px]">
                      <p className="text-lg md:text-xl font-normal text-white text-center mb-4 whitespace-nowrap">US Landscaping<br></br>Services</p>
                      <div className="border border-white/30 hover:border-white rounded-full w-48 h-48 flex items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <p className="text-2xl md:text-3xl font-light text-white text-center relative z-10">$190B</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-center w-[240px]">
                      <p className="text-lg md:text-xl font-normal text-white text-center mb-4 whitespace-nowrap">Quoted & Bidded<br></br>Services</p>
                      <div className="border border-white/30 hover:border-white rounded-full w-48 h-48 flex items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <p className="text-2xl md:text-3xl font-light text-white text-center relative z-10">$150B</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-center w-[240px]">
                      <p className="text-lg md:text-xl font-normal text-white text-center mb-4 whitespace-nowrap">Net Revenue<br></br>Opportunity</p>
                      <div className="border border-white/30 hover:border-white rounded-full w-48 h-48 flex items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <p className="text-2xl md:text-3xl font-light text-white text-center relative z-10">$12B</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-lg md:text-xl font-light text-white opacity-60">
                      ➔ Finland is the initial target market;
                    </p>
                    <p className="text-lg md:text-xl font-light text-white opacity-60">
                      $110M net revenue opportunity
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 5: Business Model */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Business Model</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-5xl mx-auto w-full">
                  <div className="flex flex-col gap-6 items-center">
                    {/* Circles */}
                    <div className="flex gap-0 justify-center items-start mb-8">
                      {/* Circle 1: For Every Transaction */}
                      <div className="flex flex-col items-center w-[200px]">
                        <p className="text-lg md:text-xl font-normal text-white text-center mb-4">At Launch</p>
                        <div className="border border-white/30 hover:border-white rounded-full w-40 h-40 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                          <div className="relative z-10 text-center">
                            <p className="text-2xl md:text-3xl font-light text-white">2.5%</p>
                            <p className="text-sm md:text-base font-light text-white opacity-60 mt-1">take rate</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Arrow between first and second circle */}
                      <div className="flex items-center justify-center self-center mt-8">
                        <svg className="w-12 h-12 text-white opacity-60" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                          <path d="M9 18l6-6-6-6" />
                        </svg>
                      </div>
                      
                      {/* Circle 2: Escrow + Logistics Optimization */}
                      <div className="flex flex-col items-center w-[200px]">
                        <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Escrow + Logistics</p>
                        <div className="border border-white/30 hover:border-white rounded-full w-40 h-40 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                          <div className="relative z-10 text-center">
                            <p className="text-2xl md:text-3xl font-light text-white">8%</p>
                            <p className="text-sm md:text-base font-light text-white opacity-60 mt-1">take rate</p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Plus icon between circles */}
                      <div className="flex items-center justify-center self-center mt-8">
                        <svg className="w-11 h-11 text-white opacity-60" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </div>
                      
                      {/* Circle 3: Enterprise */}
                      <div className="flex flex-col items-center w-[200px]">
                        <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Tiered SaaS</p>
                        <div className="border border-white/30 hover:border-white rounded-full w-40 h-40 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                          <div className="relative z-10 text-center">
                            <p className="text-2xl md:text-3xl font-light text-white">$99/m</p>
                            <p className="text-sm md:text-base font-light text-white opacity-60 mt-1">subscription</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Text below circles */}
                    <div className="w-full max-w-3xl">
                      <p className="text-lg md:text-xl font-light text-white opacity-60 text-center">
                        ➔ As we expand from bidding to optimized logistics and escrow payments, we have a clear path to increase our take rate to 8% for every transaction
                        <br/>
                        ➔ Also, we turn compliance into infrastructure and monetize it via SaaS
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 6: Team */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Team</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-5xl mx-auto w-full">
                  <div className="flex gap-8 justify-center items-start">
                    {/* Circle 1: Peter Todorov */}
                    <div className="flex flex-col items-center w-[300px]">
                      <div className="border border-white/30 hover:border-white rounded-full w-48 h-48 flex items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 mb-6" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <img src="/peter.jpg" alt="Peter Todorov" className="w-full h-full object-cover rounded-full" />
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                      </div>
                      <div className="text-left">
                        <p className="text-sm md:text-base font-light text-white mb-4 text-center opacity-60">Founder & CEO</p>
                        <p className="text-xl md:text-3xl font-normal text-white mb-2">Peter Todorov</p>
                        <p className="text-sm md:text-base font-light text-white mb-2">Ex-Huawei | Ex-FR8</p>
                        <ul className="list-disc list-outside space-y-1 text-sm md:text-base font-light text-white  opacity-60 pl-5">
                          <li>Landscaping Foreman for 6 years</li>
                          <li>Founded insurance bidding startup</li>
                          <li>Tier-1 German automotive patent</li>
                        </ul>
                      </div>
                    </div>

                    {/* Circle 2: Heikki Vesikallio */}
                    <div className="flex flex-col items-center w-[300px]">
                      <div className="border border-white/30 hover:border-white rounded-full w-48 h-48 flex items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 mb-6" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <img src="/heikki.jpg" alt="Heikki Vesikallio" className="w-full h-full object-cover rounded-full" />
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                      </div>
                      <div className="text-left">
                        <p className="text-sm md:text-base font-light text-white mb-4 text-center opacity-60">Senior Advisor</p>
                        <p className="text-xl md:text-3xl font-normal text-white mb-2">Heikki Vesikallio</p>
                        <p className="text-sm md:text-base font-light text-white mb-2">Dr. of Forestry | CEO</p>
                        <ul className="list-disc list-outside space-y-1 text-sm md:text-base font-light text-white opacity-60 pl-5">
                          <li>$25M in cumulative revenue</li>
                          <li>300+ contracting projects</li>
                          <li>International Forestry Lead for market-economy reform. Funded by World Bank.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 7: Competition */}
          <div className="w-full flex-shrink-0 h-full">
            <style dangerouslySetInnerHTML={{__html: `
              .competition-bullets li {
                list-style: none;
                position: relative;
                padding-left: 1.25rem;
              }
              .competition-bullets li::before {
                content: "•";
                position: absolute;
                left: 0;
                opacity: 0.6;
              }
              .competition-bullets li ul {
                margin-top: 0.125rem;
                margin-left: 1rem;
              }
              .competition-bullets li ul li {
                padding-left: 1.25rem;
              }
              .competition-bullets li ul li::before {
                content: "•";
                position: absolute;
                left: 0;
                opacity: 0.6;
              }
            `}} />
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Current Solutions Are Inefficient</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-6xl mx-auto w-full">
                  <div className="flex justify-center items-stretch gap-6">
                    {/* Card 1: The default behavior */}
                    <div className="flex flex-col items-center max-w-[400px] flex-1">
                      <p className="text-sm md:text-base font-light text-white text-center mb-3 opacity-60">The default behavior</p>
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full w-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <p className="text-lg md:text-xl font-normal text-white text-center mb-2">90% of the market today</p>
                          <p className="text-sm md:text-base font-light text-white text-center mb-4 opacity-60">Manual, offline, inefficient</p>
                          <ul className="competition-bullets space-y-2 text-sm md:text-base font-light text-white text-left opacity-60">
                            <li>Calling 5 to 7 landscapers</li>
                            <li>Google Search / Google Maps</li>
                            <li>Emailing</li>
                            <li>Filling forms</li>
                            <li>Personal recommendations</li>
                            <li>Facebook groups</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: Direct competitors */}
                    <div className="flex flex-col items-center max-w-[400px] flex-1">
                      <p className="text-sm md:text-base font-light text-white text-center mb-3 opacity-60">Direct competitors</p>
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full w-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <p className="text-lg md:text-xl font-normal text-white text-center mb-2">Vertical platforms</p>
                          <p className="text-sm md:text-base font-light text-white text-center mb-4 opacity-60">Public-sector procurement</p>
                          <ul className="competition-bullets space-y-4 text-sm md:text-base font-light text-white text-left">
                            <li>
                              <span className="opacity-60">Finland – Centralized (but not automated)</span>
                              <ul className="competition-bullets space-y-1 mt-1 text-xs md:text-sm">
                                <li><a href="https://tarjouspalvelu.fi" target="_blank" rel="noopener noreferrer" className="underline opacity-60 hover:opacity-100 hover:text-white">Cloudia</a> <span className="opacity-60">– Bidding</span></li>
                                <li><a href="https://www.hankintailmoitukset.fi/en/" target="_blank" rel="noopener noreferrer" className="underline opacity-60 hover:opacity-100 hover:text-white">Hilma</a> <span className="opacity-60">– Discovery</span></li>
                                <li><a href="https://www.haavi.ai/" target="_blank" rel="noopener noreferrer" className="underline opacity-60 hover:opacity-100 hover:text-white">Haavi</a> <span className="opacity-60">– Analytics</span></li>
                              </ul>
                            </li>
                            <li>
                              <span className="opacity-60">US – Awfully fragmented</span>
                              <ul className="competition-bullets space-y-1 mt-1 text-xs md:text-sm">
                                <li><a href="https://sam.gov/" target="_blank" rel="noopener noreferrer" className="underline opacity-60 hover:opacity-100 hover:text-white">SAM.gov</a> <span className="opacity-60">– Federal "black box"</span></li>
                                <li><span className="opacity-60">90K local portals</span></li>
                                <li><span className="opacity-60">Complex federal/state compliance</span></li>
                              </ul>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Text below cards */}
                  <div className="w-full max-w-3xl mx-auto mt-8">
                    <p className="text-lg md:text-xl font-light text-white opacity-60 text-center">
                      ➔ The Gap: No end-to-end platform exists to automate landscape procurement
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 8: Traction */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Early Traction & Insights</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-6xl mx-auto w-full">
                  <p className="text-xl md:text-2xl font-light text-white text-center mb-6">Onboarding via direct outreach</p>
                  <div className="flex justify-center items-center gap-0">
                    {/* Left quotes */}
                    <div className="w-[240px] mr-4 mt-8">
                      <ol className="list-decimal list-outside space-y-2 text-left text-sm md:text-base font-light text-white opacity-60 italic pl-5">
                        <li>"Who can build my garden?"</li>
                        <li>"I can't be sure if they deliver quality work."</li>
                      </ol>
                    </div>
                    
                    {/* Demand side */}
                    <div className="flex flex-col items-center w-[200px]">
                      <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Demand side</p>
                      <div className="border border-white/30 hover:border-white rounded-full w-40 h-40 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 text-center">
                          <p className="text-2xl md:text-3xl font-light text-white">5</p>
                          <p className="text-sm md:text-base font-light text-white opacity-60 mt-1">buyers</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Connection line with handshake */}
                    <div className="flex items-center justify-center mx-[-20px] z-10 mt-8">
                      <div className="w-8 h-[2px] bg-white/30"></div>
                      <div className="border border-white/30 rounded-full w-14 h-14 flex items-center justify-center bg-black shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                        <span className="text-2xl">🤝</span>
                      </div>
                      <div className="w-8 h-[2px] bg-white/30"></div>
                    </div>
                    
                    {/* Supply side */}
                    <div className="flex flex-col items-center w-[200px]">
                      <p className="text-lg md:text-xl font-normal text-white text-center mb-4">Supply side</p>
                      <div className="border border-white/30 hover:border-white rounded-full w-40 h-40 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 text-center">
                          <p className="text-2xl md:text-3xl font-light text-white">15</p>
                          <p className="text-sm md:text-base font-light text-white opacity-60 mt-1">suppliers</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Right quotes */}
                    <div className="w-[240px] ml-4 mt-8">
                      <ol className="list-decimal list-outside space-y-2 text-left text-sm md:text-base font-light text-white opacity-60 italic pl-5">
                        <li>"Where to find customers who need a garden?"</li>
                        <li>"We hate devilish customers who complain about the delivered work."</li>
                      </ol>
                    </div>
                  </div>
                  
                  {/* Bottom text */}
                  <p className="text-lg md:text-xl font-light text-white opacity-60 text-center mt-8">
                    ➔ Both struggle to find and trust each other
                    <br />
                    ➔ 90% onboarding success rate*
                    <br />
                    ➔ Automation is needed for faster GTM
                  </p>
                  {/* Note */}
                  <p className="text-xs md:text-xs font-light text-white opacity-30 text-center mt-4">
                    *No orders can be processed before the start of the season in April
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 9: GTM */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">The Chicken & Egg Problem</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-6xl mx-auto w-full">
                  <p className="text-xl md:text-2xl font-light text-white text-center mb-2">Demand-led supplier onboarding</p>
                  <p className="text-base md:text-lg font-light text-white text-center mb-6 opacity-60">Get a buyer → RFQ → invite suppliers to quote</p>
                  <div className="flex justify-center items-stretch gap-6">
                    {/* Seed Supply */}
                    <div className="flex flex-col items-center max-w-[340px] flex-1">
                      <div className="border border-white/30 hover:border-white rounded-2xl p-5 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <div className="text-center mb-4">
                            <p className="text-lg md:text-xl font-normal text-white">Seed</p>
                          </div>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Onboard buyers and make them submit RFQs</li>
                            <li>Pull "cold" suppliers onto the platform with real buyer RFQs</li>
                            <li>Immediate value on first interaction → high activation</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    {/* Drive Liquidity */}
                    <div className="flex flex-col items-center max-w-[340px] flex-1">
                      <div className="border border-white/30 hover:border-white rounded-2xl p-5 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <div className="text-center mb-4">
                            <p className="text-lg md:text-xl font-normal text-white">Liquidity</p>
                          </div>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Focus on fast liquidity: RFQ → competitive bids → win in days</li>
                            <li>Automate supplier invites</li>
                            <li>Build a database of ~700 Finnish suppliers already responding to RFQs</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    {/* Scale Global */}
                    <div className="flex flex-col items-center max-w-[340px] flex-1">
                      <div className="border border-white/30 hover:border-white rounded-2xl p-5 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <div className="text-center mb-4">
                            <p className="text-lg md:text-xl font-normal text-white">Scaling</p>
                          </div>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Replicate the proven Finnish "demand-first" GTM in the US</li>
                            <li>Standardize the "One-Click Bidding" to structurally similar global markets</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-lg md:text-xl font-light text-white opacity-60 text-center mt-8">
                    ➔ Onboard both sides with immediate value. Automate the process for fast growth.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 10: Projections */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-4 mt-4 text-center">Projections</h2>
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="border border-white/30 rounded-lg overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] relative" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent pointer-events-none"></div>
                  <table className="relative z-10 text-[11px] md:text-xs">
                    <thead>
                      <tr className="border-b border-white/20">
                        <th className="text-left font-medium text-white py-1 px-2">Year</th>
                        <th className="text-right font-medium text-white py-1 px-2 w-[100px]">2026</th>
                        <th className="text-right font-medium text-white py-1 px-2 w-[100px]">2027</th>
                        <th className="text-right font-medium text-white py-1 px-2 w-[100px]">2028</th>
                        <th className="text-right font-medium text-white py-1 px-2 w-[100px]">2029</th>
                        <th className="text-right font-medium text-white py-1 px-2 w-[100px]">2030</th>
                      </tr>
                    </thead>
                    <tbody className="font-light">
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Focus</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">Finland Market Entry</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">US Entry</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">Escrow + EU Expansion</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">Logistics + Compliance</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">Cross-Border Trade</td>
                      </tr>
                      {/* Section: Volume Metrics */}
                      <tr className="border-b border-white/20">
                        <td className="text-white/40 font-medium py-1 px-2 uppercase text-[9px] tracking-wider">Volume Metrics</td>
                        <td colSpan={5}></td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Suppliers</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">250</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">2,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">6,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">18,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">50,000</td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Total Quotes</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">500</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">4,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">15,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">50,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">160,000</td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Avg Quote Value (GMV)</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$20,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$20,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$25,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$30,000</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$30,000</td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Total GMV</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$10M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$80M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$375M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$1.5B</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$4.8B</td>
                      </tr>
                      {/* Section: Monetization Layers */}
                      <tr className="border-b border-white/20">
                        <td className="text-white/40 font-medium py-1 px-2 uppercase text-[9px] tracking-wider">Monetization Layers</td>
                        <td colSpan={5}></td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Transaction Take Rate</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">2.5%</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">2.5%</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">2.5%</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">2.5%</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">2.5%</td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Escrow Take Rate</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">0%</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">0%</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">2.5%</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">4.5%</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">5.5%</td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Avg SaaS per Supplier</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$0</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$0</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$0</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$300</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$600</td>
                      </tr>
                      {/* Section: Revenue Streams */}
                      <tr className="border-b border-white/20">
                        <td className="text-white/40 font-medium py-1 px-2 uppercase text-[9px] tracking-wider">Revenue Streams</td>
                        <td colSpan={5}></td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Transaction Revenue</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$250K</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$2M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$9.4M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$37.5M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$120M</td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">Escrow Revenue</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$0</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$0</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$9.4M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$67.5M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$264M</td>
                      </tr>
                      <tr className="group border-b border-white/10 hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white py-1 px-2">SaaS Revenue</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$0</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$0</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$0</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$5.4M</td>
                        <td className="text-white/60 group-hover:text-white transition-colors duration-75 py-1 px-2 text-right">$30M</td>
                      </tr>
                      <tr className="group hover:bg-white/5 transition-colors duration-75">
                        <td className="text-white font-medium py-1 px-2">Total Net Revenue</td>
                        <td className="text-white py-1 px-2 text-right font-medium">$250K</td>
                        <td className="text-white py-1 px-2 text-right font-medium">$2M</td>
                        <td className="text-white py-1 px-2 text-right font-medium">$18.8M</td>
                        <td className="text-white py-1 px-2 text-right font-medium">$110.4M</td>
                        <td className="text-white py-1 px-2 text-right font-medium">$414M</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-lg md:text-xl font-light text-white opacity-60 text-center mt-6 max-w-3xl">
                  ➔ Dominate the $340B landscaping market (US/EU/UK/Canada) by integrating Escrow, Logistics, and Compliance into a single global procurement platform
                </p>
              </div>
            </div>
          </div>

          {/* Slide 11: Our Ask */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Our Ask</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-3xl mx-auto text-center space-y-4 w-full">
                <p className="text-3xl md:text-4xl font-light text-white">
                  <strong className="font-normal">€2,000,000</strong>
                </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 12: Use of Funds */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-white mb-8 mt-8 text-center">Use of Funds</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-6xl mx-auto w-full">
                  <div className="flex justify-center items-stretch gap-8">
                    {/* Buyer acquisition */}
                    <div className="flex flex-col items-center max-w-[280px] flex-1">
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <div className="text-center mb-4">
                            <p className="text-lg md:text-xl font-normal text-white">Buyer acquisition</p>
                            <p className="text-lg md:text-xl font-normal text-white">35%</p>
                          </div>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Outbound and inbound campaigns toward</li>
                            <ul className="list-[circle] list-outside space-y-2 text-sm md:text-sm font-light text-white text-left pl-4">
                              <li>Consumers with a building permit</li>
                              <li>Property managers</li>
                              <li>Property caretakers</li>
                            </ul>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    {/* Supplier acquisition */}
                    <div className="flex flex-col items-center max-w-[280px] flex-1">
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <div className="text-center mb-4">
                            <p className="text-lg md:text-xl font-normal text-white">Supplier acquisition</p>
                            <p className="text-lg md:text-xl font-normal text-white">15%</p>
                          </div>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Sourcing automation (engineering)</li>
                            <li>Onboarding with RFQs (engineering)</li>
                            <li>Education calls</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    {/* Product development */}
                    <div className="flex flex-col items-center max-w-[280px] flex-1">
                      <div className="border border-white/30 hover:border-white rounded-2xl p-6 flex flex-col justify-start relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200 h-full" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.1) 100%)' }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                        <div className="relative z-10 w-full">
                          <div className="text-center mb-4">
                            <p className="text-lg md:text-xl font-normal text-white">Product development</p>
                            <p className="text-lg md:text-xl font-normal text-white">50%</p>
                          </div>
                          <ul className="list-disc list-outside space-y-2 text-sm md:text-base font-light text-white text-left opacity-60 pl-4">
                            <li>Vector database for indexing relevant suppliers</li>
                            <li>AI-negotiation for bidding</li>
                            <li>Database for platform users (quotes, orders, etc.)</li>
                            <li>Payment system (0% fee → bank transfer)</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="group absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 backdrop-blur-md bg-white/5 border border-white/20 hover:border-white rounded-full p-3 transition-all duration-200 shadow-[inset_0_3px_6px_rgba(0,0,0,0.4),0_3px_6px_rgba(0,0,0,0.4)] hover:shadow-[inset_0_3px_6px_rgba(255,255,255,0.2),0_6px_12px_rgba(0,0,0,0.5)]"
            aria-label="Next slide"
          >
            <svg
              className="w-6 h-6 text-white/60 group-hover:text-white transition-colors duration-200 overflow-visible group-hover:translate-x-1.5 transition-transform duration-200 ease-out"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
              <line
                x1="16"
                y1="12"
                x2="-4"
                y2="12"
                strokeLinecap="round"
                strokeWidth={2}
                className="[stroke-dasharray:20] [stroke-dashoffset:20] group-hover:[stroke-dashoffset:0] transition-all duration-300 ease-out"
              />
            </svg>
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="mt-8 flex gap-3 z-10">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`group transition-all duration-100 hover:scale-110 ${
              currentSlide === index
                ? 'scale-110 opacity-100'
                : 'scale-100 opacity-60 hover:opacity-100'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            <div
              className={`w-20 h-14 md:w-24 md:h-16 rounded-lg overflow-hidden cursor-pointer transition-all duration-100 bg-black ${
                currentSlide === index
                  ? 'border border-white shadow-[inset_0_3px_6px_rgba(255,255,255,0.2),0_6px_12px_rgba(0,0,0,0.5)]'
                  : 'border border-white/20 group-hover:border-white shadow-[inset_0_3px_6px_rgba(0,0,0,0.4),0_3px_6px_rgba(0,0,0,0.4)] group-hover:shadow-[inset_0_3px_6px_rgba(255,255,255,0.2),0_6px_12px_rgba(0,0,0,0.5)]'
              }`}
            >
              <div className="w-full h-full flex flex-col items-center justify-center p-2">
                <div className={`text-[10px] md:text-xs font-normal truncate w-full text-center transition-colors duration-100 ${
                  currentSlide === index ? 'text-white' : 'text-white/60 group-hover:text-white'
                }`}>
                  {slideTitles[index]}
                </div>
              </div>
            </div>
          </button>
        ))}
        </div>
      </div>
    </main>
  )
}

