'use client'

import { useState } from 'react'

export default function PitchDeckPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const totalSlides = 11

  const slideTitles = [
    'TerraTender',
    'Problem',
    'Solution',
    'Market Size',
    'Business Model',
    'Competition',
    'Traction and GTM',
    'Projections',
    'Team',
    'Our Ask',
    'Use of Funds'
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8 relative">
      {/* Main Content Container - wraps slide and mini cards */}
      <div className="w-full max-w-7xl relative flex flex-col items-center">
        {/* Slide Container */}
        <div className="w-full h-[75vh] relative overflow-hidden">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white border border-gray-300 rounded-full p-3 transition-all duration-200 hover:scale-110"
            aria-label="Previous slide"
          >
            <svg
              className="w-6 h-6 text-gray-700"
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
            </svg>
          </button>
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* Slide 1: Title */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col items-center justify-center">
              <h1 className="text-5xl md:text-6xl font-normal text-gray-900 mb-4 text-center">TerraTender</h1>
              <p className="text-xl md:text-2xl font-light text-black mb-4 text-center italic">Landscape procurement with one click</p>
              <a 
                href="https://terratender.fi/en/demo" 
                className="text-green-600 hover:text-green-700 underline text-center text-lg md:text-xl"
              >
                Demo
              </a>
            </div>
          </div>

          {/* Slide 2: Problem */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Problem</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-4xl mx-auto space-y-6 w-full">
                <div className="space-y-4">
                  <p className="text-xl md:text-2xl font-light text-black text-center leading-relaxed">
                    <strong className="font-normal">Landscaping projects are overpaid and slowed </strong>
                    because the procurement process – sourcing, bidding, and paying – is fragmented, manual, and often chained.
                  </p>
                </div>
                <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                  <p className="text-lg md:text-xl text-gray-700 text-center italic">
                    Customer: "I need service for A, B, and C." → 3 Contractor: "I need service for A, B, and C."
                  </p>
                </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3: Solution */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Solution</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-4xl mx-auto w-full">
                <p className="text-xl md:text-2xl font-light text-black text-center leading-relaxed mb-6">
                  <strong className="font-normal">A marketplace</strong> that sources local suppliers, runs competitive bids, optimizes quotes, and handles unified payments all with a single request for quote.
                </p>
                <div className="flex justify-center">
                  <img src="/how_it_works_pipeline.png" alt="How it works pipeline" className="max-w-full h-auto" />
                </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 4: Market Size */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Market Size</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-3xl mx-auto w-full">
                <p className="text-xl md:text-2xl font-light text-black text-center">
                  How much of the transactions happen through RFQ
                </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 5: Business Model */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Business Model</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-3xl mx-auto w-full">
                <p className="text-3xl md:text-4xl font-light text-black text-center">
                  <strong className="font-normal">2.5%</strong> platform fee for every transaction
                </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 6: Competition */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Competition</h2>
              <div className="flex-1"></div>
            </div>
          </div>

          {/* Slide 7: Traction and GTM */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Traction and GTM</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-4xl mx-auto space-y-6 w-full">
                <div className="space-y-4">
                  <p className="text-xl md:text-2xl font-light text-black">
                    <strong className="font-normal">40 suppliers</strong> onboarded pre-launch via direct sales calls
                  </p>
                  <p className="text-lg md:text-xl text-gray-600 italic">→ This is slow</p>
                </div>
                <div className="mt-8 space-y-4">
                  <p className="text-xl md:text-2xl font-light text-black">
                    <strong className="font-normal">Faster GTM</strong> is to:
                  </p>
                  <ol className="list-decimal list-inside space-y-3 text-lg md:text-xl font-light text-black ml-4">
                    <li>Scrape the contact info of 1,000 suppliers</li>
                    <li>Launch the product</li>
                    <li>Onboard the suppliers via email together with requests for quotes</li>
                  </ol>
                </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 8: Projections */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Projections</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-4xl mx-auto space-y-8 w-full">
                <div className="space-y-3">
                  <p className="text-2xl md:text-3xl font-light text-black">
                    <strong className="font-normal">Summer 2026:</strong> 1,000 Finnish suppliers onboarded
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-lg md:text-xl font-light text-gray-700 ml-4">
                    <li>$100M in processed payments</li>
                    <li>$2.5M in revenue</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <p className="text-2xl md:text-3xl font-light text-black">
                    <strong className="font-normal">Summer 2027:</strong> 10,000 US suppliers on the platform
                  </p>
                </div>
                <div className="space-y-3">
                  <p className="text-2xl md:text-3xl font-light text-black">
                    <strong className="font-normal">Summer 2028:</strong> → Germany, Poland, The Netherlands
                  </p>
                </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 9: Team */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Team</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-3xl mx-auto w-full">
                <p className="text-3xl md:text-4xl font-light text-black text-center">
                  Peter & Heikki
                </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 10: Our Ask */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Our Ask</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-3xl mx-auto text-center space-y-4 w-full">
                <p className="text-3xl md:text-4xl font-light text-black">
                  <strong className="font-normal">€2M</strong> at a <strong className="font-normal">€20M</strong> valuation
                </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 11: Use of Funds */}
          <div className="w-full flex-shrink-0 h-full">
            <div className="w-full h-full bg-white border border-gray-300 rounded-3xl p-12 flex flex-col">
              <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-8 mt-8 text-center">Use of Funds</h2>
              <div className="flex-1 flex items-center justify-center">
                <div className="max-w-3xl mx-auto space-y-4 w-full">
                <ul className="list-disc list-inside space-y-3 text-xl md:text-2xl font-light text-black ml-4">
                  <li><strong className="font-normal">Marketing</strong> – onboard buyers</li>
                  <li><strong className="font-normal">Sales</strong> – onboard suppliers</li>
                  <li><strong className="font-normal">Engineering</strong> – scraping tool, AI-negotiation, payment system, database</li>
                </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white border border-gray-300 rounded-full p-3 transition-all duration-200 hover:scale-110"
            aria-label="Next slide"
          >
            <svg
              className="w-6 h-6 text-gray-700"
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
            </svg>
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="mt-8 flex gap-3 z-10">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-100 hover:scale-110 ${
              currentSlide === index
                ? 'scale-110 opacity-100'
                : 'scale-100 opacity-60 hover:opacity-80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            <div
              className={`w-20 h-14 md:w-24 md:h-16 bg-white border rounded-lg overflow-hidden cursor-pointer transition-all duration-100 ${
                currentSlide === index
                  ? 'border-green-600'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="w-full h-full flex flex-col items-center justify-center p-2">
                <div className="text-[10px] md:text-xs font-normal text-gray-900 truncate w-full text-center">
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

