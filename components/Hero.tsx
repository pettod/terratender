'use client'

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 animate-fade-in"
    >
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-slide-up">
          Tarjouspyyntökilpailutus
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Discover modern solutions for your landscaping needs. We combine
          innovation with expertise to bring your vision to life.
        </p>
      </div>
    </section>
  )
}

