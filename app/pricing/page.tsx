'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Pricing() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Pricing Cards Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Hinnasto
            </h1>
            <p className="text-xl text-black font-light max-w-2xl mx-auto mb-6">
              TerraTender veloittaa liittymismaksun alustalla myyviltä osapuolilta
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
            {/* Buyer Pricing Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 flex flex-col opacity-0 animate-fade-up" style={{ animationDelay: '0s' }}>
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Free
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-gray-900">0€</span>
                </div>
                <p className="text-black font-light">
                  Liity alustaan ja aloita tarjouksien vastaanotto
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-black flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-black font-light">Pääsy laajaan asiakasverkostoon</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-black flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-black font-light">Keskitetty myyntikanava viheralan tarpeisiin</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-black flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-black font-light">Yksi tilausjärjestelmä</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-black flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-black font-light">6%:n alustamaksu</span>
                </li>
              </ul>

              <Link
                href="/pricing"
                className="block w-full bg-black hover:bg-gray-800 text-white text-center py-3 rounded-full font-semibold text-lg transition-colors duration-200 mt-auto"
              >
                Liity nyt
              </Link>
              
              <p className="text-gray-600/60 text-xs text-center mt-4">
                *Kaikkiin tilauksiin lisätään 6%:n alustamaksu. 
                Myyjä saa aina täyden pyytämänsä hinnan, ja veloitamme ostajalta alustamaksun suuruisen transaktiomarginaalin.
              </p>
            </div>

            {/* Supplier/Contractor Pricing Card */}
            <div className="bg-gradient-to-br from-green-800 via-green-700 to-green-600 border-2 rounded-2xl p-8 flex flex-col relative overflow-hidden opacity-0 animate-fade-up" style={{ borderColor: '#22c55e', animationDelay: '0.2s' }}>
              {/* Suosituin Badge */}
              <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold text-sm px-4 py-2 rounded-bl-2xl rounded-tr-2xl z-20 shadow-lg">
                Suosituin
              </div>
              
              {/* Bright green diagonal line from bottom left to top right */}
              <div 
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, transparent 25%, rgba(144, 238, 144, 0.3) 45%, rgba(144, 238, 144, 0.4) 50%, rgba(144, 238, 144, 0.3) 55%, transparent 75%)'
                }}
              ></div>
              
              <div className="text-center mb-8 relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Standard
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-white">200€</span>
                  <span className="text-xl text-green-100 ml-2">/vuosi</span>
                </div>
                <p className="text-white font-light">
                  Standard-hinnoittelu
                </p>
              </div>
              
              {/* Early Bird Badge */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg p-4 mb-6 text-center relative z-10 shimmer overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-white font-bold text-lg">Early bird -tarjous</span>
                  </div>
                  <p className="text-white font-semibold text-xl mb-2">
                    <span className="text-2xl">200€</span> ensimmäiset 5 vuotta
                  </p>
                  <p className="text-white/80 text-xs mt-2">
                    Tarjous voimassa 31.1.2026 asti
                  </p>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow relative z-10">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-white flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-white font-light">Kaikki Free-paketin edut</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-white flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-white font-light">2,5%:n alustamaksu</span>
                </li>
              </ul>

              <Link
                href="/pricing"
                className="block w-full bg-white text-green-700 text-center py-3 rounded-full font-semibold text-lg transition-all duration-200 mt-auto relative z-10 hover:shadow-[0_0_12px_rgba(255,255,255,0.4)]"
              >
                Liity nyt
              </Link>
              
              <p className="text-white/60 text-xs text-center mt-4 relative z-10">
                *Kaikkiin tilauksiin lisätään 2,5%:n alustamaksu. 
                Myyjä saa aina täyden pyytämänsä hinnan, ja veloitamme ostajalta alustamaksun suuruisen transaktiomarginaalin.
              </p>
            </div>

            {/* Premium Pricing Card */}
            <div className="bg-white border-2 border-purple-600 rounded-2xl p-8 flex flex-col relative overflow-hidden opacity-0 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              {/* Bright purple gradient at top left and bottom right, white diagonal from bottom left to top right */}
              <div 
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{
                  background: 'linear-gradient(315deg, rgba(221, 160, 221, 0.3) 0%, rgba(221, 160, 221, 0.2) 20%, transparent 40%, transparent 60%, rgba(221, 160, 221, 0.2) 80%, rgba(221, 160, 221, 0.3) 100%)'
                }}
              ></div>
              
              <div className="text-center mb-8 relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-purple-700 mb-4">
                  Premium
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-purple-700">5000€</span>
                  <span className="text-xl text-purple-600 ml-2">/vuosi</span>
                </div>
                <p className="text-purple-700 font-light">
                  Premium-hinnoittelu ja etuudet
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow relative z-10">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-purple-700 font-light">Kaikki Standard-paketin edut</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-purple-700 font-light">Etusijoitettu näkyvyys</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-purple-700 font-light">0%:n alustamaksu</span>
                </li>
              </ul>

              <Link
                href="/pricing"
                className="block w-full bg-purple-600 hover:bg-purple-700 text-white text-center py-3 rounded-full font-semibold text-lg transition-colors duration-200 mt-auto relative z-10"
              >
                Liity nyt
              </Link>

              <p className="text-purple-600/50 text-xs text-center mt-4">
                *Yhteenkään tilaukseen ei lisätä alustamaksua.
                Myyjä saa aina täyden pyytämänsä hinnan, ja veloitamme ostajalta suoraan myyjän pyytämän summan ilman alustamaksua.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
