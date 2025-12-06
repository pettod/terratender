'use client'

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

        <Footer />
      </div>
    </main>
  )
}
