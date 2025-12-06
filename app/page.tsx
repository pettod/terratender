'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main 
      className="min-h-screen relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'url(/landscape.jpg)',
      }}
    >
      {/* Green overlay */}
      <div className="absolute inset-0 bg-green-50/40"></div>
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        
        {/* Call to Action Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Aloita kilpailutus tänään
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Kilpailuta projektisi kymmenien paikallisten yritysten kesken ja saa parhaat tarjoukset.
            </p>
            <Link
              href="/new-tender"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-200"
            >
              Luo uusi kilpailutus
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
