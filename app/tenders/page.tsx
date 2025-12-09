'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { tendersData } from '@/data/tenders'
import { getCheapestQuotes, getUniqueCompaniesCount } from '@/data/tenders'

export default function Tenders() {
  return (
    <main className="min-h-screen bg-green-50/30">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Kilpailutukset
          </h1>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Seuraa kilpailutustesi tilaa ja tarjouksia täältä.
          </p>

          {tendersData.length === 0 ? (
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
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Ei kilpailutuksia vielä
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Kun luot ensimmäisen kilpailutuksesi, se näkyy tässä.
                  </p>
                  <Link
                    href="/new-tender"
                    className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Luo uusi kilpailutus
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <div className="space-y-6">
                {tendersData.map((tender, index) => {
                  const cheapestQuotes = getCheapestQuotes(tender, 1)
                  const cheapestPrice = cheapestQuotes.length > 0 ? cheapestQuotes[0].totalPrice : null
                  return (
                    <div key={tender.id} className={index !== tendersData.length - 1 ? 'pb-6 border-b border-gray-200' : ''}>
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            {tender.title}
                          </h2>
                          <p className="text-gray-600 mb-4">
                            {tender.description}
                          </p>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">Lähetetty:</span>
                              <span>{tender.requestsSent} yritykselle</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">Vastaanotettu:</span>
                              <span className="text-green-600 font-semibold">{getUniqueCompaniesCount(tender)} yritykseltä</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">Luotu:</span>
                              <span>{new Date(tender.createdAt).toLocaleDateString('fi-FI')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 md:mt-0 flex flex-col items-end gap-3">
                          {cheapestPrice && (
                            <div className="text-right">
                              <div className="text-sm text-gray-500 mb-1">Halvin tarjous</div>
                              <div className="text-2xl font-bold text-green-600">
                                {cheapestPrice.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}
                              </div>
                            </div>
                          )}
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            tender.status === 'open' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {tender.status === 'open' ? 'Avoin' : 'Suljettu'}
                          </span>
                        </div>
                      </div>

                      {tender.quotesReceived > 0 && (
                        <div className="mt-4">
                          <Link
                            href={`/tenders/${tender.id}`}
                            className="inline-block text-green-600 hover:text-green-700 font-medium"
                          >
                            Näytä kaikki tarjoukset →
                          </Link>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
