'use client'

import Link from 'next/link'

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-56 pb-20 px-4 sm:px-6 lg:px-8 animate-fade-in relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'url(/landscape.jpg)',
      }}
    >
      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-green-50/40 backdrop-blur-[1px]"></div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-slide-up">
          Tarjouspyyntökilpailutus
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-800 max-w-3xl mx-auto animate-slide-up mb-4" style={{ animationDelay: '0.2s' }}>
        Tee vain yksi tarjouspyyntö – me kartoitamme puolestasi kaikki tarvittavat tavarantoimittajat ja löydämme edullisimmat hinnat. Kilpailutamme tuotteet kymmenien yritysten kesken ja toimitamme sinulle parhaat vaihtoehdot. Yksi pyyntö, yksi maksu.
        </p>
        <Link
          href="/request-for-quote"
          className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold transition-colors duration-100 mt-4"
        >
          Luo uusi kilpailutus
        </Link>
      </div>
    </section>
  )
}

