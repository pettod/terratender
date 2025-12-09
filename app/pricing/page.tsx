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
            {/* Supplier/Contractor Pricing Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Toimittajat ja urakoitsijat
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-gray-900">200€</span>
                  <span className="text-xl text-gray-600 ml-2">/vuosi</span>
                </div>
                <p className="text-gray-600 mb-6">
                  Liity alustaan toimittajana tai urakoitsijana ja aloita tarjouksien vastaanotto
                </p>
              </div>
              
              {/* Early Bird Badge */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg p-4 mb-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-white font-bold text-lg">Early bird - tarjous</span>
                </div>
                <p className="text-white font-semibold text-xl">
                  <span className="line-through opacity-75">200€</span>{' '}
                  <span className="text-2xl">0€</span> elinikäinen alennus
                </p>
                <p className="text-white/90 text-sm mt-2">
                  Liity nyt ja säästä 200€ elinikäisesti!
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Saat tarjouspyyntöjä suoraan alustalle</span>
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
                  <span className="text-gray-700">Pääsy laajaan asiakasverkostoon</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Automaattinen kilpailutusprosessi</span>
                </li>
              </ul>

              <Link
                href="/new-tender"
                className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
              >
                Liity nyt
              </Link>
            </div>

            {/* Buyer Pricing Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Tilaajat
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-gray-900">Ilmainen</span>
                </div>
                <p className="text-gray-600 mb-6">
                  Tee tarjouspyyntöjä ja vertaile tarjouksia ilmaiseksi
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Rajoittamaton määrä tarjouspyyntöjä</span>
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
                  <span className="text-gray-700">Vertailuraportit parhaista tarjouksista</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">Turvallinen maksutapa</span>
                </li>
              </ul>

              <Link
                href="/new-tender"
                className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
              >
                Aloita nyt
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-green-50 rounded-lg p-6">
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
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-2">Läpinäkyvyys</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Selkeä hinnoittelu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Ei piilotettuja maksuja</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>Maksu näkyy ennen vahvistusta</span>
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
