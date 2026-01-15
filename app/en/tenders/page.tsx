'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { tendersData } from '@/data/tenders'
import { getCheapestQuotes, getUniqueCompaniesCount } from '@/data/tenders'
import { translateTenderTitle, translateTenderDescription } from '@/translations/tenders'

export default function Tenders() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Tenders
          </h1>
          <p className="text-xl text-black font-light text-center max-w-2xl mx-auto mb-12">
            Track your tender status and quotes here
          </p>

          <div className="max-w-5xl mx-auto">
            {tendersData.length === 0 ? (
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
                  <h2 className="text-2xl font-semibold text-black mb-4">
                    No tenders yet
                  </h2>
                  <p className="text-black font-light mb-8">
                    When you create your first tender, it will appear here.
                  </p>
                  <Link
                    href="/en/request-for-quote"
                    className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-100"
                  >
                    Create new tender
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-green-600/70 overflow-hidden">
              {tendersData.map((tender) => {
                const cheapestQuotes = getCheapestQuotes(tender, 1)
                const cheapestPrice = cheapestQuotes.length > 0 ? cheapestQuotes[0].totalPrice : null
                return (
                  <Link
                    key={tender.id}
                    href={`/en/tenders/${tender.id}`}
                    className="block px-6 md:px-8 py-6 md:py-8 hover:bg-gray-50 transition-colors duration-100 cursor-pointer border-b border-gray-200 last:border-b-0"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="text-sm text-black font-light mb-2">
                          <span>{new Date(tender.createdAt).toLocaleDateString('en-US')}</span>
                        </div>
                        <h2 className="text-2xl font-bold text-black mb-2">
                          {translateTenderTitle(tender.title, 'en')}
                        </h2>
                        <p className="text-black font-light mb-4">
                          {translateTenderDescription(tender.description, 'en')}
                        </p>
                        <div className="flex items-baseline gap-2">
                          <div className="text-4xl font-bold text-green-600 leading-none">{getUniqueCompaniesCount(tender)}</div>
                          <div className="text-sm text-black font-light self-end pb-1">
                            <span className="text-xs text-black font-light">/{tender.requestsSent}</span>{' '}
                            quotes received
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 md:mt-0 flex flex-col items-end gap-3 md:text-right">
                        {cheapestPrice && (
                          <div>
                            <div className="text-2xl md:text-3xl font-bold text-green-600">
                              {cheapestPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                            </div>
                          </div>
                        )}
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${
                          tender.status === 'open' 
                            ? 'bg-green-100 text-green-800 border-green-200' 
                            : 'bg-gray-100 text-gray-800 border-gray-200'
                        }`}>
                          {tender.status === 'open' ? 'Open' : 'Closed'}
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
