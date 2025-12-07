'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useSearchParams, useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getTenderById, getCheapestQuotes, getQuoteById, getUniqueCompaniesCount } from '@/data/tenders'
import { CombinedQuote } from '@/data/tenders'

export default function TenderDetail() {
  const params = useParams()
  const searchParams = useSearchParams()
  const quoteId = searchParams.get('quote')
  const tenderId = params.id as string
  
  const tender = getTenderById(tenderId)
  
  // Memoize these to prevent unnecessary recalculations
  const cheapestQuotes = useMemo(() => {
    return tender ? getCheapestQuotes(tender, 3) : []
  }, [tender])
  
  const selectedQuote = useMemo(() => {
    return quoteId && tender ? getQuoteById(tender, quoteId) : null
  }, [quoteId, tender])
  
  // Track which delivery groups are selected (using Set for O(1) lookups)
  const [selectedDeliveries, setSelectedDeliveries] = useState<Set<number>>(new Set())
  
  // Initialize with all deliveries selected when quote changes
  useEffect(() => {
    if (selectedQuote && selectedQuote.deliveryGroups.length > 0) {
      setSelectedDeliveries(new Set(selectedQuote.deliveryGroups.map((_, index) => index)))
    } else {
      setSelectedDeliveries(new Set())
    }
  }, [selectedQuote?.id]) // Only depend on quote ID, not the entire object
  
  // Memoized toggle function
  const toggleDelivery = useCallback((index: number) => {
    setSelectedDeliveries(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }, [])
  
  // Memoized calculations
  const selectedDeliveryTotal = useMemo(() => {
    if (!selectedQuote) return 0
    return selectedQuote.deliveryGroups
      .filter((_, index) => selectedDeliveries.has(index))
      .reduce((sum, group) => sum + group.deliveryCost, 0)
  }, [selectedQuote, selectedDeliveries])
  
  const finalTotal = useMemo(() => {
    if (!selectedQuote) return 0
    return selectedQuote.totalItemPrice + selectedDeliveryTotal
  }, [selectedQuote, selectedDeliveryTotal])
  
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
                <span className="ml-2 font-medium text-green-600">{getUniqueCompaniesCount(tender)} yritykseltä</span>
              </div>
              <div>
                <span className="text-gray-500">Luotu:</span>
                <span className="ml-2 font-medium">{new Date(tender.createdAt).toLocaleDateString('fi-FI')}</span>
              </div>
            </div>
          </div>

          {selectedQuote ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Yhdistetty tarjous
                </h2>
              </div>

              <div className="space-y-4 mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Tuotteet ja palvelut</h3>
                <div className="border-t border-gray-200 pt-4">
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="text-left text-xs font-medium text-gray-500 uppercase border-b border-gray-200">
                          <th className="py-3 pr-4">Tuote/Palvelu</th>
                          <th className="py-3 pr-4">Määrä</th>
                          <th className="py-3 pr-4">Yritys</th>
                          <th className="py-3 pr-4 text-right">Hinta/yksikkö</th>
                          <th className="py-3 pr-4 text-right">Toimitus</th>
                          <th className="py-3 pr-4 text-right">Toimituspäivä</th>
                          <th className="py-3 text-right">Yhteensä</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedQuote.items.map((item, index) => {
                          // Find the delivery group for this item to get the actual delivery cost
                          const deliveryGroupIndex = selectedQuote.deliveryGroups.findIndex(g => 
                            g.companyName === item.companyName
                          )
                          const deliveryGroup = deliveryGroupIndex >= 0 
                            ? selectedQuote.deliveryGroups[deliveryGroupIndex] 
                            : null
                          
                          // Check if this delivery group is selected
                          const isDeliverySelected = deliveryGroupIndex >= 0 
                            ? selectedDeliveries.has(deliveryGroupIndex)
                            : false
                          
                          // If multiple items from same company, divide shared cost, otherwise use individual cost
                          const itemDeliveryCost = deliveryGroup 
                            ? (deliveryGroup.items.length > 1 
                                ? deliveryGroup.deliveryCost / deliveryGroup.items.length
                                : item.deliveryCost)
                            : item.deliveryCost
                          
                          return (
                            <tr key={index} className="border-b border-gray-100">
                              <td className="py-3 pr-4 text-gray-700">{item.itemName}</td>
                              <td className="py-3 pr-4 text-gray-600">{item.quantity} {item.unit}</td>
                              <td className="py-3 pr-4 text-gray-600">{item.companyName}</td>
                              <td className="py-3 pr-4 text-right text-gray-600">
                                {item.pricePerUnit.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}
                              </td>
                              <td className="py-3 pr-4 text-right text-gray-600">
                                {isDeliverySelected && itemDeliveryCost > 0 ? (
                                  <span>
                                    {itemDeliveryCost.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    {deliveryGroup && deliveryGroup.items.length > 1 && (
                                      <span className="text-xs text-gray-500 block">(jaettu {deliveryGroup.items.length} tuotteen kesken)</span>
                                    )}
                                  </span>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                              <td className="py-3 pr-4 text-right text-gray-600">
                                {new Date(item.deliveryDate).toLocaleDateString('fi-FI')}
                              </td>
                              <td className="py-3 text-right font-medium text-gray-900">
                                {item.totalPrice.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-4 mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Toimitukset</h3>
                <div className="space-y-3">
                  {selectedQuote.deliveryGroups.map((group, index) => {
                    const isSelected = selectedDeliveries.has(index)
                    return (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 mt-1">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleDelivery(index)}
                              className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500 focus:ring-2 cursor-pointer"
                            />
                          </div>
                          <div className="flex-1 flex justify-between items-start">
                            <div>
                              <span className={`font-medium ${isSelected ? 'text-gray-900' : 'text-gray-400 line-through'}`}>
                                Yritys: {group.companyName}
                              </span>
                              <p className={`text-sm mt-1 ${isSelected ? 'text-gray-600' : 'text-gray-400 line-through'}`}>
                                Toimituspäivä: {new Date(group.deliveryDate).toLocaleDateString('fi-FI')}
                              </p>
                              <p className={`text-xs mt-1 ${isSelected ? 'text-gray-500' : 'text-gray-400 line-through'}`}>
                                Tuotteet: {group.items.map(i => i.itemName).join(', ')}
                              </p>
                              <p className={`text-xs mt-1 ${isSelected ? 'text-gray-500' : 'text-gray-400 line-through'}`}>
                                Etäisyys: {group.deliveryDistance} km
                              </p>
                            </div>
                            <span className={`font-medium ${isSelected ? 'text-gray-900' : 'text-gray-400 line-through'}`}>
                              {group.deliveryCost.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Tuotteet yhteensä</span>
                  <span>{selectedQuote.totalItemPrice.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Toimitukset yhteensä</span>
                  <span>{selectedDeliveryTotal.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
                  <span>Yhteensä</span>
                  <span>{finalTotal.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}</span>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <span className="text-gray-500 text-sm">Aikaisin toimituspäivä:</span>
                  <span className="ml-2 font-medium text-gray-900">
                    {new Date(selectedQuote.earliestDeliveryDate).toLocaleDateString('fi-FI')}
                  </span>
                </div>
                <div className="pt-6">
                  <button
                    className="w-full py-4 px-6 rounded-lg font-semibold text-lg transition-colors duration-200 bg-green-600 hover:bg-green-700 text-white"
                  >
                    Osta tämä tarjous
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {cheapestQuotes.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Kolme edullisinta tarjousta
                  </h2>
                  <div className="space-y-4">
                    {cheapestQuotes.map((quote, index) => (
                      <Link
                        key={quote.id}
                        href={`/tenders/${tender.id}?quote=${quote.id}`}
                        className="block bg-green-50 border-2 border-green-200 rounded-lg p-5 hover:border-green-400 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="mb-3">
                              <span className="text-xl font-semibold text-gray-700">
                                Tarjous {String.fromCharCode(65 + index)}
                              </span>
                            </div>
                            <div className="space-y-1">
                              <p className="text-xs text-gray-500">
                                Tuotteet: {quote.totalItemPrice.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}
                              </p>
                              <p className="text-xs text-gray-500">
                                Toimitukset: {quote.totalDeliveryPrice.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}
                              </p>
                              <p className="text-xs text-gray-500">
                                Aikaisin toimitus: {new Date(quote.earliestDeliveryDate).toLocaleDateString('fi-FI')}
                              </p>
                            </div>
                          </div>
                          <div className="text-right ml-4">
                            <div className="text-2xl font-bold text-green-700 mb-2">
                              {quote.totalPrice.toLocaleString('fi-FI', { style: 'currency', currency: 'EUR' })}
                            </div>
                            <span className="text-sm text-green-600 font-medium">
                              Näytä yksityiskohdat →
                            </span>
                          </div>
                        </div>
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

