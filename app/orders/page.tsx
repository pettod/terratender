'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Orders() {
  return (
    <main className="min-h-screen bg-green-50/30">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Tilaukset
          </h1>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Näet kaikki tilauksesi ja niiden tilan täältä.
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12">
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-16 w-16 text-gray-400 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Ei tilauksia vielä
                </h2>
                <p className="text-gray-600 mb-8">
                  Kun hyväksyt ensimmäisen tarjouksen, se näkyy tässä.
                </p>
                <Link
                  href="/tenders"
                  className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200"
                >
                  Siirry kilpailutuksiin
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

