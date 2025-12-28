'use client'

import { useEffect, useRef } from 'react'

export default function Home() {
  const handleBookDemo = () => {
    // Handle demo booking - navigate to calendar link
    window.location.href = 'https://cal.com/peter-todorov/viheralan-kauppapaikka'
  }

  const testimonials = [
    {
      id: 1,
      text: "TerraTenderillä löysimme viheralan urakoitsijan helposti. Aiemmin urakoitsijan löytäminen on ollut iso työ.",
      name: "Kesämökin rakentaja"
    },
    {
      id: 2,
      text: "TerraTender automatisoi hinnanoptimoinnin täysin. Se vapautti minulta 60 tuntia kuukaudessa muuhun kuin rutiinityöhön.",
      name: "Urakoitsija"
    },
    {
      id: 3,
      text: "Olemme pieni peluri alalla, mutta tämä alusta on lisännyt näkyvyyttämme huomattavasti! Suosittelen lämpimästi.",
      name: "Taimitarhan omistaja"
    },
    {
      id: 4,
      text: "TerraTenderillä löysimme kaikki viheralan tuotteet vaivatta – asia, johon ennen kului tuhottoman paljon aikaa nettisivuja selailemalla.",
      name: "Kuluttaja"
    },
    {
      id: 5,
      text: "Markkinapaikka on mullistanut työtapamme. Löydämme oikeat yhteistyökumppanit nyt moninkertaisesti nopeammin kuin ennen.",
      name: "Urakoitsija"
    },
    {
      id: 6,
      text: "Olen valmis maksamaan lähes mitä vain erikoiskasveista, joita Suomesta ei löydy. Tältä alustalta löysin oikeat myyjät ulkomailta silmänräpäyksessä!",
      name: "Intohimoinen harrastaja"
    },
    {
      id: 7,
      text: "Ennen yhteistyökumppanimme veloittivat 20 – 30%:n välityspalkkiot meidän suosittelemisesta. Nyt asiakkaat löytävät meidät suoraan ja edullisesti!",
      name: "Urakoitsija"
    },
  ]

  const carouselRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>()
  const positionRef = useRef(0)
  const lastTimeRef = useRef(0)
  const CARD_WIDTH = 368
  const CARD_GAP = 24
  const SCROLL_SPEED = 0.2 // pixels per frame (adjust for speed)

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

  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Early Bird Banner */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 w-full py-3 px-4 sm:px-6 lg:px-8 relative shimmer overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center justify-center gap-3 text-white">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6L12 2z"/>
            </svg>
            <span className="font-semibold text-sm sm:text-base">
              Early bird -tarjous voimassa 31.1.2026 asti
            </span>
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6L12 2z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="w-full bg-white border-b border-gray-200 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Logo and Name */}
          <div className="flex items-center gap-3">
            <img src="/favicon.ico" alt="TerraTender" className="w-6 h-6" />
            <span className="text-xl font-normal text-gray-900">TerraTender</span>
          </div>
          
          {/* Right: Login Button */}
          <button className="px-6 py-2 bg-white text-green-600 border border-green-600 hover:bg-green-50 rounded-full font-medium text-sm transition-colors duration-200">
            Kirjaudu
          </button>
        </div>
      </nav>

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
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Löydä oikea viheralan toimija heti
              </h2>
              <p className="text-xl text-black font-light max-w-2xl mx-auto">
              Varaa demo ja pääse osaksi viheralan suurinta markkinapaikkaa, josta voit tilata kaikki viherpalvelut yhdellä klikkauksella koko Suomessa
              </p>
            </div>

            {/* Demo Booking Button */}
            <div className="text-center mb-12 relative z-10 px-12 md:px-16">
              <button
                onClick={handleBookDemo}
                className="px-10 py-3 bg-green-600 text-white hover:bg-green-700 rounded-full font-semibold text-lg transition-colors duration-200"
              >
                Varaa demo
              </button>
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
                {testimonials.map((testimonial) => (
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

      {/* Footer */}
      <footer className="w-full border-t border-gray-200 bg-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: Logo and Name */}
          <div className="flex items-center gap-3">
            <img src="/favicon.ico" alt="TerraTender" className="w-6 h-6" />
            <span className="text-xl font-normal text-gray-900">TerraTender</span>
          </div>
          
          {/* Right: Contact Info */}
          <div className="flex items-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">info@terratender.fi</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

