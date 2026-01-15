'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useSearchParams, useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getTenderById, getCheapestQuotes, getQuoteById, getUniqueCompaniesCount, getCompanyRating, CombinedQuote, CombinedQuoteItem, DeliveryGroup, CompanyItemOffer, RequiredItem } from '@/data/tenders'
import { translateItemName, translateTenderTitle, translateTenderDescription, translateCompanyName } from '@/translations/tenders'

// Star rating component
function StarRating({ rating, companyName, reviewCount }: { rating: number; companyName: string; reviewCount: number }) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)
  
  return (
    <div className="flex items-center gap-1">
      <span className="text-sm font-semibold text-black">{rating.toFixed(1)}</span>
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <svg key={`full-${i}`} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        {hasHalfStar && (
          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <defs>
              <linearGradient id={`half-${companyName.replace(/\s/g, '')}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#D1D5DB" />
              </linearGradient>
            </defs>
            <path fill={`url(#half-${companyName.replace(/\s/g, '')})`} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={`empty-${i}`} className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <a href="#" className="text-xs text-green-600 hover:text-green-700 hover:underline align-super">({reviewCount})</a>
    </div>
  )
}

export default function TenderDetail() {
  const params = useParams()
  const searchParams = useSearchParams()
  const quoteId = searchParams.get('quote')
  const tenderId = params.id as string
  
  const tender = getTenderById(tenderId)
  
  // Get the optimized (cheapest) quote
  const optimizedQuote = useMemo(() => {
    return tender ? getCheapestQuotes(tender, 1)[0] : null
  }, [tender])
  
  // Get multiple quotes to show alternatives
  const allQuotes = useMemo(() => {
    return tender ? getCheapestQuotes(tender, 20) : []
  }, [tender])
  
  const selectedQuote = useMemo(() => {
    return quoteId && tender ? getQuoteById(tender, quoteId) : optimizedQuote
  }, [quoteId, tender, optimizedQuote])
  
  // State for expanded rows (tracking which product rows are expanded)
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set())
  
  // State for selected offers per product (itemType -> offerId)
  const [selectedOffers, setSelectedOffers] = useState<Map<string, string>>(new Map())
  
  // Initialize selected offers from current quote
  useEffect(() => {
    if (selectedQuote && tender) {
      const offers = new Map<string, string>()
      selectedQuote.items.forEach(item => {
        const offer = tender.companyOffers.find(o => 
          o.itemName === item.itemName && 
          o.companyName === item.companyName &&
          o.status === 'received'
        )
        if (offer) {
          offers.set(item.itemType, offer.id)
        }
      })
      setSelectedOffers(offers)
    }
  }, [selectedQuote, tender])
  
  // Function to toggle row expansion
  const toggleRowExpansion = useCallback((index: number) => {
    setExpandedRows(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }, [])
  
  // Function to select an offer for a product
  const selectOffer = useCallback((itemType: string, offerId: string) => {
    setSelectedOffers(prev => {
      const newMap = new Map(prev)
      newMap.set(itemType, offerId)
      return newMap
    })
  }, [])

  // Helper function to calculate delivery groups
  const calculateDeliveryGroups = useCallback((items: CombinedQuoteItem[], allOffers: CompanyItemOffer[]): DeliveryGroup[] => {
    const companyGroups: Map<string, CombinedQuoteItem[]> = new Map()
    
    items.forEach(item => {
      if (!companyGroups.has(item.companyName)) {
        companyGroups.set(item.companyName, [])
      }
      companyGroups.get(item.companyName)!.push(item)
    })

    const deliveryGroups: DeliveryGroup[] = []
    
    companyGroups.forEach((groupItems, companyName) => {
      const itemOffers = groupItems.map(item => {
        return allOffers.find(o => 
          o.companyName === item.companyName && 
          o.itemType === item.itemType
        )
      }).filter(Boolean) as CompanyItemOffer[]

      if (itemOffers.length > 0) {
        const offerWithDelivery = itemOffers.find(o => o.deliveryCostPerItem > 0 || o.deliveryCostPerGroup > 0)
        const offer = offerWithDelivery || itemOffers[0]

        const deliveryCost = groupItems.length > 1 
          ? offer.deliveryCostPerGroup 
          : offer.deliveryCostPerItem

        const deliveryDates = groupItems.map(item => {
          const itemOffer = allOffers.find(o => 
            o.companyName === item.companyName && 
            o.itemType === item.itemType
          )
          return itemOffer?.deliveryDate || new Date().toISOString().split('T')[0]
        })
        const earliestDate = deliveryDates.reduce((earliest, date) => 
          new Date(date) < new Date(earliest) ? date : earliest,
          deliveryDates[0]
        )

        const distanceHash = companyName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        const deliveryDistance = Math.round((distanceHash % 50) + 15)

        deliveryGroups.push({
          companyName,
          items: groupItems,
          deliveryCost,
          deliveryDate: earliestDate,
          deliveryDistance
        })
      }
    })

    return deliveryGroups
  }, [])

  // Compute current quote based on selected offers
  const currentQuote = useMemo(() => {
    if (!tender || !selectedQuote) return selectedQuote

    const validOffers = tender.companyOffers.filter(o => o.status === 'received')
    const newItems: CombinedQuoteItem[] = []

    tender.requiredItems.forEach(reqItem => {
      const selectedOfferId = selectedOffers.get(reqItem.type)
      let offer: CompanyItemOffer | undefined

      if (selectedOfferId) {
        // Use the selected offer
        offer = validOffers.find(o => o.id === selectedOfferId && o.itemType === reqItem.type)
      }

      // If no selected offer or not found, use the original from selectedQuote
      if (!offer) {
        const originalItem = selectedQuote.items.find(i => i.itemType === reqItem.type)
        if (originalItem) {
          newItems.push(originalItem)
          return
        }
        // Fallback: find any offer for this item type
        offer = validOffers.find(o => o.itemType === reqItem.type)
      }

      if (offer) {
        const quoteItem: CombinedQuoteItem = {
          itemType: reqItem.type,
          itemName: offer.itemName,
          quantity: reqItem.quantity,
          unit: reqItem.unit,
          companyName: offer.companyName,
          pricePerUnit: offer.price,
          totalPrice: offer.price * reqItem.quantity,
          deliveryCost: offer.deliveryCostPerItem,
          sharedDeliveryCost: offer.deliveryCostPerGroup,
          deliveryDate: offer.deliveryDate
        }
        newItems.push(quoteItem)
      }
    })

    const deliveryGroups = calculateDeliveryGroups(newItems, validOffers)
    const totalItemPrice = newItems.reduce((sum, item) => sum + item.totalPrice, 0)
    const totalDeliveryPrice = deliveryGroups.reduce((sum, group) => sum + group.deliveryCost, 0)
    const earliestDeliveryDate = deliveryGroups.length > 0
      ? deliveryGroups.reduce((earliest, group) => 
          new Date(group.deliveryDate) < new Date(earliest) ? group.deliveryDate : earliest,
          deliveryGroups[0].deliveryDate
        )
      : new Date().toISOString().split('T')[0]

    return {
      id: selectedQuote.id,
      items: newItems,
      deliveryGroups,
      totalItemPrice,
      totalDeliveryPrice,
      totalPrice: totalItemPrice + totalDeliveryPrice,
      earliestDeliveryDate
    } as CombinedQuote
  }, [tender, selectedQuote, selectedOffers, calculateDeliveryGroups])
  
  // Function to find quotes that include a specific offer
  const getQuotesWithOffer = useCallback((offerId: string) => {
    if (!tender) return []
    return allQuotes.filter(quote => 
      quote.items.some(item => {
        const offer = tender.companyOffers.find(o => o.id === offerId)
        return offer && item.itemName === offer.itemName && item.companyName === offer.companyName
      })
    ).slice(0, 3) // Show top 3 quotes with this offer
  }, [tender, allQuotes])
  
  // Track which delivery groups are selected (using Set of company names for stability)
  const [selectedDeliveries, setSelectedDeliveries] = useState<Set<string>>(new Set())
  
  // Initialize with all deliveries selected when quote changes
  useEffect(() => {
    if (currentQuote && currentQuote.deliveryGroups.length > 0) {
      setSelectedDeliveries(new Set(currentQuote.deliveryGroups.map(g => g.companyName)))
    } else {
      setSelectedDeliveries(new Set())
    }
  }, [currentQuote?.id]) // Only depend on quote ID, not the entire object
  
  // Memoized toggle function
  const toggleDelivery = useCallback((companyName: string) => {
    setSelectedDeliveries(prev => {
      const newSet = new Set(prev)
      if (newSet.has(companyName)) {
        newSet.delete(companyName)
      } else {
        newSet.add(companyName)
      }
      return newSet
    })
  }, [])
  
  // Memoized calculations
  const selectedDeliveryTotal = useMemo(() => {
    if (!currentQuote) return 0
    return currentQuote.deliveryGroups
      .filter(group => selectedDeliveries.has(group.companyName))
      .reduce((sum, group) => sum + group.deliveryCost, 0)
  }, [currentQuote, selectedDeliveries])

  const finalTotal = useMemo(() => {
    if (!currentQuote) return 0
    return currentQuote.totalItemPrice + selectedDeliveryTotal
  }, [currentQuote, selectedDeliveryTotal])
  
  if (!tender) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-black mb-4">Tender not found</h1>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl border border-green-600/70 p-6 md:p-8 mb-6">
            <div className="text-sm text-black font-light mb-2">
              <span>{new Date(tender.createdAt).toLocaleDateString('en-US')}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
              {translateTenderTitle(tender.title, 'en')}
            </h1>
            <p className="text-black font-light mb-6">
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

          {currentQuote ? (
            <div className="bg-white rounded-2xl border border-green-600/70 p-6 md:p-8 mb-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-black">
                  Optimized Quote
                </h2>
              </div>

              <div className="space-y-4 mb-6">
                <h3 className="text-lg font-semibold text-black">Products and Services</h3>
                <div className="border-t border-gray-200 pt-4">
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="text-left text-xs font-medium text-black font-light uppercase border-b border-gray-200">
                          <th className="py-3 pr-4">Product/Service</th>
                          <th className="py-3 pr-4">Quantity</th>
                          <th className="py-3 pr-4">Company</th>
                          <th className="py-3 pr-4 text-right">Price/unit</th>
                          <th className="py-3 pr-4 text-right">Delivery</th>
                          <th className="py-3 pr-4 text-right">Delivery date</th>
                          <th className="py-3 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentQuote.items.map((item, index) => {
                          // Find the delivery group for this item to get the actual delivery cost
                          const deliveryGroup = currentQuote.deliveryGroups.find(g => 
                            g.companyName === item.companyName
                          ) || null
                          
                          // Check if this delivery group is selected
                          const isDeliverySelected = deliveryGroup 
                            ? selectedDeliveries.has(deliveryGroup.companyName)
                            : false
                          
                          // If multiple items from same company, divide shared cost, otherwise use individual cost
                          const itemDeliveryCost = deliveryGroup 
                            ? (deliveryGroup.items.length > 1 
                                ? deliveryGroup.deliveryCost / deliveryGroup.items.length
                                : item.deliveryCost)
                            : item.deliveryCost
                          
                          // Get all offers for this product type
                          const allOffersForItem = tender?.companyOffers.filter(o => 
                            o.itemType === item.itemType && o.status === 'received'
                          ) || []
                          
                          const isExpanded = expandedRows.has(index)
                          const selectedOfferId = selectedOffers.get(item.itemType)
                          const requiredItem = tender?.requiredItems.find(ri => ri.type === item.itemType)
                          
                          return (
                            <>
                              <tr 
                                key={index} 
                                onClick={() => toggleRowExpansion(index)}
                                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
                              >
                                <td className="py-3 pr-4 text-black font-light">{translateItemName(item.itemName, 'en')}</td>
                                <td className="py-3 pr-4 text-black font-light">{item.quantity} {item.unit}</td>
                                <td className="py-3 pr-4 text-black font-light">{translateCompanyName(item.companyName, 'en')}</td>
                                <td className="py-3 pr-4 text-right text-black font-light">
                                  {item.pricePerUnit.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                                </td>
                                <td className="py-3 pr-4 text-right text-black font-light">
                                  {isDeliverySelected && itemDeliveryCost > 0 ? (
                                    <span>
                                      {itemDeliveryCost.toLocaleString('en-US', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                      {deliveryGroup && deliveryGroup.items.length > 1 && (
                                        <span className="text-xs text-black font-light block">(shared between {deliveryGroup.items.length} items)</span>
                                      )}
                                    </span>
                                  ) : (
                                    <span className="text-black font-light">-</span>
                                  )}
                                </td>
                                <td className="py-3 pr-4 text-right text-black font-light">
                                  {new Date(item.deliveryDate).toLocaleDateString('en-US')}
                                </td>
                                <td className="py-3 text-right font-medium text-black">
                                  {item.totalPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                                </td>
                              </tr>
                              {isExpanded && requiredItem && (
                                <tr onClick={(e) => e.stopPropagation()}>
                                  <td colSpan={7} className="px-4 py-4 bg-gray-50">
                                    <div className="space-y-3">
                                      <h4 className="font-semibold text-black mb-3">All quotes:</h4>
                                      {allOffersForItem.map((offer) => {
                                        const totalPrice = offer.price * requiredItem.quantity
                                        const isSelected = selectedOfferId === offer.id
                                        
                                        return (
                                          <div
                                            key={offer.id}
                                            className={`p-4 rounded-lg border ${
                                              isSelected 
                                                ? 'bg-green-50 border-green-300' 
                                                : 'bg-white border-gray-200'
                                            }`}
                                          >
                                            <div 
                                              className="flex items-start gap-4"
                                              onClick={(e) => e.stopPropagation()}
                                            >
                                              <div className="flex-shrink-0 mt-1">
                                                <input
                                                  type="checkbox"
                                                  checked={isSelected}
                                                  onChange={() => selectOffer(item.itemType, offer.id)}
                                                  className="w-5 h-5 accent-green-600 border-gray-300 rounded cursor-pointer"
                                                  onClick={(e) => e.stopPropagation()}
                                                />
                                              </div>
                                              <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-4">
                                                <div>
                                                  <p className="text-xs text-black font-light mb-1">Company</p>
                                                  <p className="font-medium text-black">{translateCompanyName(offer.companyName, 'en')}</p>
                                                  {(() => {
                                                    const rating = getCompanyRating(offer.companyName)
                                                    return rating ? (
                                                      <StarRating 
                                                        rating={rating.averageRating} 
                                                        companyName={offer.companyName}
                                                        reviewCount={rating.reviewCount} 
                                                      />
                                                    ) : null
                                                  })()}
                                                </div>
                                                <div>
                                                  <p className="text-xs text-black font-light mb-1">Price/unit</p>
                                                  <p className="font-medium text-black">
                                                    {offer.price.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                                                  </p>
                                                </div>
                                                <div>
                                                  <p className="text-xs text-black font-light mb-1">Delivery</p>
                                                  <p className="font-medium text-black">
                                                    {offer.deliveryCostPerItem.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                                                  </p>
                                                </div>
                                                <div>
                                                  <p className="text-xs text-black font-light mb-1">Delivery date</p>
                                                  <p className="font-medium text-black">
                                                    {new Date(offer.deliveryDate).toLocaleDateString('en-US')}
                                                  </p>
                                                </div>
                                                <div>
                                                  <p className="text-xs text-black font-light mb-1">Total</p>
                                                  <p className="font-bold text-green-600">
                                                    {totalPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                                                  </p>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        )
                                      })}
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-4 mb-6">
                <h3 className="text-lg font-semibold text-black">Deliveries</h3>
                <div className="space-y-3">
                  {currentQuote.deliveryGroups.map((group, index) => {
                    const isSelected = selectedDeliveries.has(group.companyName)
                    return (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 mt-1">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleDelivery(group.companyName)}
                              className="w-5 h-5 accent-green-600 border-gray-300 rounded cursor-pointer"
                            />
                          </div>
                          <div className="flex-1 flex justify-between items-start">
                            <div>
                              <span className={`font-medium ${isSelected ? 'text-black' : 'text-black/40 line-through'}`}>
                                {translateCompanyName(group.companyName, 'en')}
                              </span>
                              <p className={`text-sm mt-1 font-light ${isSelected ? 'text-black' : 'text-black/40 line-through'}`}>
                                Delivery date: {new Date(group.deliveryDate).toLocaleDateString('en-US')}
                              </p>
                              <p className={`text-xs mt-1 font-light ${isSelected ? 'text-black' : 'text-black/40 line-through'}`}>
                                Products: {group.items.map(i => translateItemName(i.itemName, 'en')).join(', ')}
                              </p>
                              <p className={`text-xs mt-1 font-light ${isSelected ? 'text-black' : 'text-black/40 line-through'}`}>
                                Distance: {group.deliveryDistance} km
                              </p>
                            </div>
                            <span className={`font-medium ${isSelected ? 'text-black' : 'text-black/40 line-through'}`}>
                              {group.deliveryCost.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-black font-light">
                  <span>Products total</span>
                  <span>{currentQuote.totalItemPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}</span>
                </div>
                <div className="flex justify-between text-black font-light">
                  <span>Deliveries total</span>
                  <span>{selectedDeliveryTotal.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span>{finalTotal.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}</span>
                </div>
                <div className="pt-3 border-t border-gray-200">
                  <span className="text-black font-light text-sm">Earliest delivery date:</span>
                  <span className="ml-2 font-medium text-black">
                    {new Date(currentQuote.earliestDeliveryDate).toLocaleDateString('en-US')}
                  </span>
                </div>
                <div className="pt-6 flex justify-end">
                  <button
                    className="py-2 px-6 rounded-full font-medium text-lg transition-colors duration-100 bg-green-600 text-white hover:bg-green-700"
                  >
                    Purchase this quote
                  </button>
                </div>
              </div>
            </div>
          ) : (
            optimizedQuote && (
              <div className="bg-white rounded-2xl border border-green-600/70 p-6 md:p-8 mb-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-black">
                    Optimized Quote
                  </h2>
                </div>
                <Link
                  href={`/en/tenders/${tender.id}?quote=${optimizedQuote.id}`}
                  className="block bg-green-50 border-2 border-green-200 rounded-lg p-5 hover:border-green-400 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="mb-3">
                        <span className="text-xl font-semibold text-black">
                          Optimized Quote
                        </span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-black font-light">
                          Products: {optimizedQuote.totalItemPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                        </p>
                        <p className="text-xs text-black font-light">
                          Deliveries: {optimizedQuote.totalDeliveryPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                        </p>
                        <p className="text-xs text-black font-light">
                          Earliest delivery: {new Date(optimizedQuote.earliestDeliveryDate).toLocaleDateString('en-US')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-bold text-green-700 mb-2">
                        {optimizedQuote.totalPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                      </div>
                      <span className="text-sm text-green-600 font-medium">
                        Show details →
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            )
          )}

        </div>
      </section>

      <Footer />
    </main>
  )
}
