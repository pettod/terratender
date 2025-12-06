'use client'

import { useSearchParams, useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getTenderById, getCheapestQuotes } from '@/data/tenders'
import { Quote } from '@/data/tenders'

export default function TenderDetail() {
  const params = useParams()
  const searchParams = useSearchParams()
  const quoteId = searchParams.get('quote')
  const tenderId = params.id as string
  
  const tender = getTenderById(tenderId)
  
  if (!tender) {
    return (
      <main className="min-h-screen bg-green-50/30">
        <Navbar />
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Kilpailutusta ei löytynyt</h1>
            <Link href="/tenders" className="text-green-600 hover:text-green-700">
              ← Takaisin kilpailutuksiin
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  const cheapestQuotes = getCheapestQuotes(tender, 3)
  const selectedQuote = quoteId ? tender.quotes.find(q => q.id === quoteId) : null

  return (
    <main className="min-h-screen bg-green-50/30">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/tenders" className="text-green-600 hover:text-green-700 mb-6 inline-block">
            ← Takaisin kilpailutuksiin
          </Link>

          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {tender.title}
            </h1>
            <p className="text-gray-600 mb-6">
              {tender.description}
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <div>
                <span className="text-gray-500">Lähetetty:</span>
                <span className="ml-2 font-medium">{tender.requestsSent} yritykselle</span>
              </div>
              <div>
                <span className="text-gray-500">Vastaanotettu:</span>
                <span className="ml-2 font-medium text-green-600">{tender.quotesReceived} tarjousta</span>
              </div>
              <div>
                <span className="text-gray-500">Luotu:</span>
                <span className="ml-2 font-medium">{new Date(tender.createdAt).toLocaleDateString('fi-FI')}</span>
              </div>
            </div>
          </div>

          {selectedQuote ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedQuote.companyName}
                </h2>
                <button
                  onClick={() => window.history.back()}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Tuotteet ja palvelut</h3>
                <div className="border-t border-gray-200 pt-4">
                  {selectedQuote.items.map((item, index) => (
                    <div key={index} className="flex justify-between py-3 border-b border-gray-100 last:border-0">
                      <span className="text-gray-700">{item.name}</span>
                      <span className="font-medium text-gray-900">{item.price.toLocaleString('fi-FI')} €</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Toimitus</span>
                  <span>{selectedQuote.deliveryPrice.toLocaleString('fi-FI')} €</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
                  <span>Yhteensä</span>
                  <span>{selectedQuote.totalPrice.toLocaleString('fi-FI')} €</span>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <span className="text-gray-500 text-sm">Toimituspäivä:</span>
                  <span className="ml-2 font-medium text-gray-900">
                    {new Date(selectedQuote.deliveryDate).toLocaleDateString('fi-FI')}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <>
              {cheapestQuotes.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Kolme halvinta tarjousta
                  </h2>
                  <div className="space-y-4">
                    {cheapestQuotes.map((quote, index) => (
                      <Link
                        key={quote.id}
                        href={`/tenders/${tender.id}?quote=${quote.id}`}
                        className="block bg-green-50 border-2 border-green-200 rounded-lg p-5 hover:border-green-400 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-gray-700">
                            {index + 1}. {quote.companyName}
                          </span>
                        </div>
                        <div className="text-2xl font-bold text-green-700 mb-2">
                          {quote.totalPrice.toLocaleString('fi-FI')} €
                        </div>
                        <p className="text-xs text-gray-500 mb-3">
                          Toimitus: {new Date(quote.deliveryDate).toLocaleDateString('fi-FI')}
                        </p>
                        <span className="text-sm text-green-600 font-medium">
                          Näytä yksityiskohdat →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}

