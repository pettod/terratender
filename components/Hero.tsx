'use client'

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
      <div className="absolute inset-0 bg-green-300/40 backdrop-blur-[1px]"></div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-slide-up">
          Tarjouspyyntökilpailutus
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-800 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Kuvaa tarjouspyyntösi ja kilpailuta se meidän kautta kymmenien paikallisten yritysten kesken.
        </p>
      </div>
    </section>
  )
}

