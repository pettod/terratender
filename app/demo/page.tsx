'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Home() {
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
                <p className="text-gray-600">
                  Kerrot mitä tuotteita tai materiaaleja tarvitset (esim. mullat, kasvit, kiveykset, rakenteet).
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-green-700">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Markkinakartoitus</h3>
                <p className="text-gray-600">
                  Alustamme etsii kaikki relevantit tavarantoimittajat ja valmistajat. Mukana on satoja yrityksiä – niin isoja kuin pieniäkin.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-green-700">3</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Automaattinen kilpailutus</h3>
                <p className="text-gray-600">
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
                <p className="text-gray-600">
                  Lopputuloksena saat yhden koonnin, jossa näkyvät parhaat hinnat, toimitusajat ja ehdot.
                </p>
              </div>

              {/* Step 5 */}
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-green-700">5</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Yksi maksu</h3>
                <p className="text-gray-600">
                  Teet maksun helposti palvelun kautta. Me hoidamme toimittajien välisen koordinoinnin ja viestinnän.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section 
        className="py-20 px-4 sm:px-6 lg:px-8 relative bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/garden.png)',
        }}
      >
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-green-50/20 backdrop-blur-[1px]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          {/* Semi-transparent white text box */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 max-w-xl w-full shadow-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Arvolupaus
            </h2>
            <div className="flex flex-col gap-0 max-w-2xl mx-auto">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Säästät aikaa</h3>
                    <p className="text-gray-600">Ei tarvetta etsiä toimittajia ja vertailla hintoja itse.</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Säästät rahaa</h3>
                    <p className="text-gray-600">Automaattinen kilpailutus löytää parhaat hinnat markkinoilta.</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Helppous</h3>
                    <p className="text-gray-600">Kaikki hoituu yhdellä pyynnöllä ja yhdellä maksulla.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Kenelle palvelu sopii
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-800 font-medium">Kuluttajille</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-800 font-medium">Viheralan ammattilaisille</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-800 font-medium">Rakennusliikkeille</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-800 font-medium">Kunnille ja infrarakentajille</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-800 font-medium">Pienille ja keskisuurille urakoitsijoille</span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-800 font-medium">Piharakentajille ja -suunnittelijoille</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us / CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-green-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Miksi me?
          </h2>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Olemme rakentaneet alustan, joka yksinkertaistaa viheralan ja rakentamisen tarjousprosessin. Sen sijaan, että käyttäisit aikaa useiden toimittajien etsimiseen ja hintojen vertailuun, TerraTender tekee kaiken tämän puolestasi vain yhdellä tarjouspyynnöllä.
          </p>
          <Link
            href="/new-tender"
            className="inline-block bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-full font-semibold text-lg transition-colors duration-200"
          >
            Aloita nyt – tee ensimmäinen tarjouspyyntö
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
