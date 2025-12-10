'use client'

export default function Home() {
  const handleBookDemo = () => {
    // Handle demo booking - navigate to calendar link
    window.location.href = 'https://cal.com/peter-todorov/viheralan-kauppapaikka'
  }

  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Early Bird Banner */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 w-full py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-3 text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold text-sm sm:text-base">
              Early bird -tarjous voimassa 31.1.2026 asti
            </span>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <section className="w-full pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Testimonial Cards Container with Gradient Background */}
          <div 
            className="relative rounded-3xl p-12 md:p-16 overflow-hidden"
            style={{
              background: 'linear-gradient(to bottom, white 15%, rgba(22, 163, 74, 0.1) 30%, rgba(22, 163, 74, 0.4) 40%, rgb(22, 163, 74, 0.9) 60%, rgb(15, 118, 53) 80%, rgb(13, 76, 37) 100%)'
            }}
          >
            {/* Heading Section */}
            <div className="text-center mb-6 relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                TerraTender
              </h2>
              <p className="text-xl text-black font-light max-w-2xl mx-auto">
              Varaa demo ja pääse osaksi viheralan suurinta markkinapaikkaa, josta voit tilata kaikki viherpalvelut yhdellä klikkauksella koko Suomessa
              </p>
            </div>

            {/* Demo Booking Button */}
            <div className="text-center mb-12 relative z-10">
              <button
                onClick={handleBookDemo}
                className="px-10 py-3 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold text-lg transition-colors duration-200"
              >
                Varaa demo
              </button>
            </div>
            {/* Animated Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              {/* Card 1 */}
              <div className="bg-white/25 backdrop-blur-lg rounded-2xl p-6 border border-white/30">
                <div className="mb-4">
                  <div className="text-2xl font-bold text-white">🌿</div>
                </div>
                <p className="text-white mb-6 leading-relaxed italic">
                  "TerraTender on muuttanut täysin miten löydämme viheralan palveluntarjoajia. Automaattinen kilpailutus säästää meille tunteja aikaa joka viikko."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    MK
                  </div>
                  <div>
                    <p className="font-bold text-white">Matti Kivinen</p>
                    <p className="text-sm text-gray-200">Projektipäällikkö</p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white/25 backdrop-blur-lg rounded-2xl p-6 border border-white/30">
                <div className="mb-4">
                  <div className="text-2xl font-bold text-white">🌳</div>
                </div>
                <p className="text-white mb-6 leading-relaxed italic">
                  "Yksi alusta, kaikki tarjoukset. TerraTenderin kautta saamme parhaat hinnat ja laadukkaat palveluntarjoajat ilman vaivaa."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    SL
                  </div>
                  <div>
                    <p className="font-bold text-white">Sari Lehtonen</p>
                    <p className="text-sm text-gray-200">Ostopäällikkö</p>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white/25 backdrop-blur-lg rounded-2xl p-6 border border-white/30">
                <div className="mb-4">
                  <div className="text-2xl font-bold text-white">🍃</div>
                </div>
                <p className="text-white mb-6 leading-relaxed italic">
                  "Automaattinen kilpailutus ja keskitetty järjestelmä on säästänyt meidät sadoilta sähköposteilta ja puheluilla. Loistava palvelu!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    JP
                  </div>
                  <div>
                    <p className="font-bold text-white">Jukka Peltola</p>
                    <p className="text-sm text-gray-200">Toimitusjohtaja</p>
                  </div>
                </div>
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
            <span className="text-2xl">🌳</span>
            <span className="text-xl font-bold text-gray-900">TerraTender</span>
          </div>
          
          {/* Right: Contact Info */}
          <div className="flex items-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">info@terratender.fi</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm">+358 44 283 7983</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

