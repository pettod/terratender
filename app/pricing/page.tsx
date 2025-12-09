'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Pricing() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Hinnasto
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Yksinkertainen ja läpinäkyvä hinnoittelu kaikille alustan käyttäjille
          </p>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Buyer Pricing Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 flex flex-col">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Tilaajat
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-gray-900">0€</span>
                </div>
                <p className="text-gray-600">
                  Tee tarjouspyyntöjä ja vertaile tarjouksia
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Pääsy laajaan viheralan verkostoon</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Helppo tarjousten lähettäminen</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Automaattinen kilpailutus</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Kaikki hankinnat yhdellä laskulla</span>
                </li>
              </ul>

              <Link
                href="/new-tender"
                className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-4 rounded-full font-semibold text-lg transition-colors duration-200 mt-auto"
              >
                Aloita nyt
              </Link>
            </div>

            {/* Supplier/Contractor Pricing Card */}
            <div className="bg-gradient-to-br from-green-800 via-green-700 to-green-600 border-2 rounded-2xl p-8 flex flex-col relative overflow-hidden" style={{ borderColor: '#22c55e' }}>
              {/* Bright green diagonal line from bottom left to top right */}
              <div 
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, transparent 25%, rgba(144, 238, 144, 0.3) 45%, rgba(144, 238, 144, 0.4) 50%, rgba(144, 238, 144, 0.3) 55%, transparent 75%)'
                }}
              ></div>
              
              <div className="text-center mb-8 relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Toimittajat ja urakoitsijat
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-white">200€</span>
                  <span className="text-xl text-green-100 ml-2">/vuosi</span>
                </div>
                <p className="text-green-50">
                  Liity alustaan ja aloita tarjouksien vastaanotto
                </p>
              </div>
              
              {/* Early Bird Badge */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg p-4 mb-6 text-center relative z-10">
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

              <ul className="space-y-4 mb-8 flex-grow relative z-10">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-white flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-white">Pääsy laajaan asiakasverkostoon</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-white flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-white">Keskitetty myyntikanava viheralan tarpeisiin</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-white flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-white">Yksi tilausjärjestelmä</span>
                </li>
              </ul>

              <Link
                href="/new-tender"
                className="block w-full bg-white text-green-700 text-center py-4 rounded-full font-semibold text-lg transition-all duration-200 mt-auto relative z-10 hover:shadow-[0_0_12px_rgba(255,255,255,0.4)]"
              >
                Liity nyt
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Transaction Fee Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-gray-200">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Transaktioiden käsittelymaksu
              </h2>
              <div className="mb-6">
                <span className="text-5xl md:text-6xl font-bold text-green-600">2.5%</span>
                <span className="text-xl text-gray-600 ml-2">marginaali</span>
              </div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Veloitamme 2.5% marginaalin jokaisesta alustan kautta tehdystä transaktiosta. 
                Tämä kattaa maksun käsittelyn, turvallisuuden ja alustan ylläpidon.
              </p>
            </div>

            <div className="mt-8">
              <div className="bg-green-50 rounded-lg p-6 max-w-md mx-auto">
                <h3 className="font-semibold text-gray-900 mb-2">Mitä maksu kattaa</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Turvallinen maksunkäsittely</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Toimittajien koordinoinnin</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Alustan ylläpidon</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
