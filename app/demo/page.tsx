'use client'

import Link from 'next/link'
import { useRef, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Home() {
  const targetAudienceCards = [
    { id: 1, text: 'Kuluttajille' },
    { id: 2, text: 'Viheralan ammattilaisille' },
    { id: 3, text: 'Rakennusliikkeille' },
    { id: 4, text: 'Kunnille ja infrarakentajille' },
    { id: 5, text: 'Pienille ja keskisuurille urakoitsijoille' },
    { id: 6, text: 'Piharakentajille ja -suunnittelijoille' },
  ]

  const audienceCarouselRef = useRef<HTMLDivElement>(null)
  const audienceAnimationFrameRef = useRef<number>()
  const audiencePositionRef = useRef(0)
  const audienceLastTimeRef = useRef(0)
  const CARD_WIDTH = 280 // Fixed width for all cards
  const CARD_GAP = 24
  const SCROLL_SPEED = 0.15 // pixels per frame

  const setupAudienceCarousel = () => {
    if (!audienceCarouselRef.current) return

    const container = audienceCarouselRef.current
    const track = container.querySelector('.audience-carousel-track') as HTMLElement
    if (!track) return

    const existingClones = track.querySelectorAll('.audience-card-clone')
    if (existingClones.length > 0) return

    const cards = track.querySelectorAll('.audience-carousel-card:not(.audience-card-clone)')
    
    cards.forEach((card) => {
      const clone = card.cloneNode(true) as HTMLElement
      clone.classList.add('audience-card-clone')
      track.appendChild(clone)
    })
  }

  const recycleAudienceCardWhenOutOfView = () => {
    if (!audienceCarouselRef.current) return

    const track = audienceCarouselRef.current.querySelector('.audience-carousel-track') as HTMLElement
    if (!track) return

    const cards = track.querySelectorAll('.audience-carousel-card:not(.audience-card-clone)')
    const totalOriginalCards = cards.length
    const cardWidthWithGap = CARD_WIDTH + CARD_GAP
    const resetThreshold = -totalOriginalCards * cardWidthWithGap

    if (audiencePositionRef.current <= resetThreshold) {
      audiencePositionRef.current = 0
      track.style.transform = `translateX(${audiencePositionRef.current}px)`
    }
  }

  const updateAudienceFrame = (currentTime: number) => {
    if (!audienceCarouselRef.current) return

    const track = audienceCarouselRef.current.querySelector('.audience-carousel-track') as HTMLElement
    if (!track) return

    if (audienceLastTimeRef.current === 0) {
      audienceLastTimeRef.current = currentTime
    }

    audiencePositionRef.current -= SCROLL_SPEED
    track.style.transform = `translateX(${audiencePositionRef.current}px)`

    recycleAudienceCardWhenOutOfView()

    audienceLastTimeRef.current = currentTime
    audienceAnimationFrameRef.current = requestAnimationFrame(updateAudienceFrame)
  }

  useEffect(() => {
    setupAudienceCarousel()
    audienceLastTimeRef.current = 0
    audienceAnimationFrameRef.current = requestAnimationFrame(updateAudienceFrame)

    return () => {
      if (audienceAnimationFrameRef.current) {
        cancelAnimationFrame(audienceAnimationFrameRef.current)
      }
    }
  }, [])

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
                Viherkilpailutus yhdellä klikkauksella
              </h2>
              <p className="text-xl text-black font-light max-w-2xl mx-auto mb-6">
                Työkalullamme tilaat viheralan tuotteet ja tarvikkeet edullisimpaan hintaan vain yhdellä tarjouspyynnöllä
              </p>
              <Link
                href="/new-tender"
                className="inline-block bg-black hover:bg-gray-800 text-white px-10 py-3 rounded-full font-semibold text-lg transition-colors duration-200"
              >
                Tee tarjouspyyntö
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16">
            Miten palvelu toimii
          </h2>
          <div className="space-y-12 md:space-y-24">
            {/* Steps 1-3 in a row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {/* Step 1 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-green-700">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Yksi tarjouspyyntö</h3>
                <p className="text-black font-light">
                  Kerrot mitä tuotteita tai materiaaleja tarvitset (esim. mullat, kasvit, kiveykset, rakenteet).
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-green-700">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Markkinakartoitus</h3>
                <p className="text-black font-light">
                  Alustamme etsii kaikki relevantit tavarantoimittajat ja valmistajat. Mukana on satoja yrityksiä – niin isoja kuin pieniäkin.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-green-700">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Automaattinen kilpailutus</h3>
                <p className="text-black font-light">
                  Järjestelmä kilpailuttaa tuotteet eri toimijoiden kesken, pyytää tarjoukset ja optimoi todelliset kokonaishinnat (tuote + kuljetus).
                </p>
              </div>
            </div>

            {/* Steps 4-5 in a row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-4xl mx-auto">
              {/* Step 4 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-green-700">4</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Vertailuraportti</h3>
                <p className="text-black font-light">
                  Lopputuloksena saat yhden koonnin, jossa näkyvät parhaat hinnat, toimitusajat ja ehdot.
                </p>
              </div>

              {/* Step 5 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-green-700">5</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Yksi maksu</h3>
                <p className="text-black font-light">
                  Teet maksun helposti palvelun kautta. Me hoidamme toimittajien välisen koordinoinnin ja viestinnän.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Garden Image Card Section with Target Audience Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Kenelle palvelu sopii
          </h2>
          <div className="relative bg-white rounded-3xl overflow-hidden">
            <img 
              src="/garden.png" 
              alt="Garden" 
              className="w-full h-[200px] md:h-[300px] object-cover"
            />
            
            {/* Target Audience Cards Overlay */}
            <div className="absolute inset-0 flex items-center justify-center py-8 md:py-12">
              <div className="relative z-10 w-full overflow-hidden px-0">
                <div 
                  ref={audienceCarouselRef}
                  className="relative overflow-hidden w-full"
                >
                  <div className="audience-carousel-track flex" style={{ gap: `${CARD_GAP}px` }}>
                    {targetAudienceCards.map((card) => (
                      <div
                        key={card.id}
                        className="audience-carousel-card flex-shrink-0"
                        style={{
                          width: `${CARD_WIDTH}px`,
                          height: '80px'
                        }}
                      >
                        <div className="flex items-center gap-3 p-5 bg-white rounded-2xl border border-gray-200 h-full">
                          <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-black font-light">{card.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us / CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Miksi me
          </h2>
          <p className="text-xl text-black font-light mx-auto mb-6">
            Olemme rakentaneet alustan, joka yksinkertaistaa viheralan tarjousprosessin. Sen<br></br>sijaan, että käyttäisit aikaa useiden toimittajien etsimiseen ja hintojen vertailuun,
            <br></br>TerraTender tekee kaiken tämän puolestasi vain yhdellä tarjouspyynnöllä.
          </p>
          <Link
            href="/new-tender"
            className="inline-block bg-black hover:bg-gray-800 text-white px-10 py-3 rounded-full font-semibold text-lg transition-colors duration-200"
          >
            Aloita nyt – tee ensimmäinen tarjouspyyntö
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
