'use client'

import Link from 'next/link'
import { useRef, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Home() {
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
                className="inline-block bg-green-600 text-white hover:bg-green-700 px-10 py-3 rounded-full font-semibold text-lg transition-colors duration-200"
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
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Yksi tarjouspyyntö</h3>
                <p className="text-black font-light">
                  Kerrot mitä tuotteita tai materiaaleja tarvitset (esim. mullat, kasvit, kiveykset, rakenteet).
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Markkinakartoitus</h3>
                <p className="text-black font-light">
                  Alustamme etsii kaikki relevantit tavarantoimittajat ja valmistajat. Mukana on satoja yrityksiä – niin isoja kuin pieniäkin.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">3</span>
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
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">4</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Vertailuraportti</h3>
                <p className="text-black font-light">
                  Lopputuloksena saat yhden koonnin, jossa näkyvät parhaat hinnat, toimitusajat ja ehdot.
                </p>
              </div>

              {/* Step 5 */}
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">5</span>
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
                Asiakkaidemme kokemuksia
              </h2>
              <p className="text-lg text-black font-light max-w-2xl mx-auto mb-20">
                Lue, mitä asiakkaat sanovat viheralan suurimmasta markkinapaikasta,<br></br>josta voit tilata kaikki viherpalvelut koko Suomen alueella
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

      {/* Why Us / CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Miksi me
          </h2>
          <p className="text-lg text-black font-light mx-auto mb-6">
            Olemme rakentaneet alustan, joka yksinkertaistaa viheralan tarjousprosessin. Sen<br></br>sijaan, että käyttäisit aikaa useiden toimittajien etsimiseen ja hintojen vertailuun,
            <br></br>TerraTender tekee kaiken tämän puolestasi vain yhdellä tarjouspyynnöllä.
          </p>
          <Link
            href="/new-tender"
            className="inline-block bg-green-600 text-white hover:bg-green-700 px-10 py-3 rounded-full font-semibold text-lg transition-colors duration-200"
          >
            Aloita nyt – tee ensimmäinen tarjouspyyntö
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
