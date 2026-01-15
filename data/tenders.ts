// Company ratings data
export interface CompanyRating {
  companyName: string
  averageRating: number
  reviewCount: number
}

export const companyRatings: CompanyRating[] = [
  { companyName: 'Yritys A', averageRating: 4.5, reviewCount: 127 },
  { companyName: 'Yritys B', averageRating: 4.8, reviewCount: 89 },
  { companyName: 'Yritys C', averageRating: 3.9, reviewCount: 45 },
  { companyName: 'Yritys D', averageRating: 4.2, reviewCount: 203 },
  { companyName: 'Yritys E', averageRating: 4.6, reviewCount: 156 },
  { companyName: 'Yritys F', averageRating: 4.1, reviewCount: 78 },
  { companyName: 'Yritys G', averageRating: 4.7, reviewCount: 112 },
  { companyName: 'Yritys H', averageRating: 3.8, reviewCount: 34 },
  { companyName: 'Yritys I', averageRating: 4.4, reviewCount: 67 },
  { companyName: 'Yritys J', averageRating: 4.3, reviewCount: 91 },
  { companyName: 'Yritys K', averageRating: 4.0, reviewCount: 52 },
]

export function getCompanyRating(companyName: string): CompanyRating | undefined {
  return companyRatings.find(r => r.companyName === companyName)
}

// Comprehensive list of garden/greenery items
export type GardenItemType = 
  | 'nurmikko' // Lawn/grass
  | 'multa' // Soil
  | 'lannoite' // Fertilizer
  | 'pensaat' // Shrubs
  | 'puut' // Trees
  | 'kukat' // Flowers
  | 'kivet' // Stones
  | 'hiekka' // Sand
  | 'sorat' // Gravel
  | 'kaide' // Fence/railing
  | 'terassilauta' // Decking boards
  | 'istutus' // Planting service
  | 'kaivuu' // Excavation
  | 'kastelu' // Irrigation
  | 'valaistus' // Lighting
  | 'noppakivet' // Noppakivet

export interface RequiredItem {
  type: GardenItemType
  name: string
  quantity: number
  unit: string // 'm²', 'm³', 'kpl', 'kg', etc.
}

export interface CompanyItemOffer {
  id: string
  companyName: string
  itemType: GardenItemType
  itemName: string
  price: number
  deliveryCostPerItem: number // Cost if this is the only item from this company
  deliveryCostPerGroup: number // Cost if multiple items from same Yritys (shared)
  deliveryDate: string
  status: 'pending' | 'received'
}

export interface CombinedQuoteItem {
  itemType: GardenItemType
  itemName: string
  quantity: number
  unit: string
  companyName: string
  pricePerUnit: number
  totalPrice: number
  deliveryCost: number // Individual delivery cost for this item
  sharedDeliveryCost: number // Shared delivery cost if multiple items from same company
  deliveryDate: string // Delivery date for this item
}

export interface DeliveryGroup {
  companyName: string
  items: CombinedQuoteItem[]
  deliveryCost: number
  deliveryDate: string
  deliveryDistance: number // Distance in kilometers
}

export interface CombinedQuote {
  id: string
  items: CombinedQuoteItem[]
  deliveryGroups: DeliveryGroup[]
  totalItemPrice: number
  totalDeliveryPrice: number
  totalPrice: number
  earliestDeliveryDate: string
}

export interface Tender {
  id: string
  title: string
  description: string
  createdAt: string
  requestsSent: number
  quotesReceived: number
  status: 'open' | 'closed'
  requiredItems: RequiredItem[]
  companyOffers: CompanyItemOffer[]
}

// Algorithm to find cheapest combinations
// Uses a greedy approach: for each required item, try different offers and generate combinations
function calculateOptimalCombinations(
  requiredItems: RequiredItem[],
  companyOffers: CompanyItemOffer[]
): CombinedQuote[] {
  const validOffers = companyOffers.filter(offer => offer.status === 'received')
  
  // For each required item type, get all available offers
  const itemOptions: Map<GardenItemType, CompanyItemOffer[]> = new Map()
  
  requiredItems.forEach(reqItem => {
    const offers = validOffers.filter(offer => offer.itemType === reqItem.type)
    if (offers.length > 0) {
      itemOptions.set(reqItem.type, offers)
    }
  })

  // Generate combinations using a more efficient approach
  // We'll generate combinations by selecting one offer per required item
  const combinations: CombinedQuote[] = []
  
  // Helper function to generate combinations recursively
  function generateCombinations(
    itemIndex: number,
    currentItems: CombinedQuoteItem[]
  ) {
    if (itemIndex >= requiredItems.length) {
      // Calculate delivery groups and total price
      const deliveryGroups = calculateDeliveryGroups(currentItems, validOffers)
      const totalItemPrice = currentItems.reduce((sum, item) => sum + item.totalPrice, 0)
      const totalDeliveryPrice = deliveryGroups.reduce((sum, group) => sum + group.deliveryCost, 0)
      const earliestDeliveryDate = deliveryGroups.length > 0
        ? deliveryGroups.reduce((earliest, group) => 
            new Date(group.deliveryDate) < new Date(earliest) ? group.deliveryDate : earliest,
            deliveryGroups[0].deliveryDate
          )
        : new Date().toISOString().split('T')[0]

      combinations.push({
        id: `combo-${combinations.length + 1}`,
        items: [...currentItems],
        deliveryGroups,
        totalItemPrice,
        totalDeliveryPrice,
        totalPrice: totalItemPrice + totalDeliveryPrice,
        earliestDeliveryDate
      })
      return
    }

    const reqItem = requiredItems[itemIndex]
    const offers = itemOptions.get(reqItem.type) || []

    // Try each available offer for this item
    offers.forEach(offer => {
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

      generateCombinations(itemIndex + 1, [...currentItems, quoteItem])
    })
  }

  generateCombinations(0, [])

  // Sort by total price and return top combinations
  return combinations.sort((a, b) => a.totalPrice - b.totalPrice)
}

function calculateDeliveryGroups(
  items: CombinedQuoteItem[],
  allOffers: CompanyItemOffer[]
): DeliveryGroup[] {
  // Group items by Yritys (since delivery address is always the same)
  const companyGroups: Map<string, CombinedQuoteItem[]> = new Map()
  
  items.forEach(item => {
    if (!companyGroups.has(item.companyName)) {
      companyGroups.set(item.companyName, [])
    }
    companyGroups.get(item.companyName)!.push(item)
  })

  // Calculate delivery cost for each group
  const deliveryGroups: DeliveryGroup[] = []
  
  companyGroups.forEach((groupItems, companyName) => {
    // Find offers for all items from this company
    const itemOffers = groupItems.map(item => {
      return allOffers.find(o => 
        o.companyName === item.companyName && 
        o.itemType === item.itemType
      )
    }).filter(Boolean) as CompanyItemOffer[]

    if (itemOffers.length > 0) {
      // Find an offer with delivery cost (prefer items with delivery over services)
      const offerWithDelivery = itemOffers.find(o => o.deliveryCostPerItem > 0 || o.deliveryCostPerGroup > 0)
      const offer = offerWithDelivery || itemOffers[0]

      // If multiple items from same company, use group pricing, otherwise per-item pricing
      const deliveryCost = groupItems.length > 1 
        ? offer.deliveryCostPerGroup 
        : offer.deliveryCostPerItem

      // Find earliest delivery date from items in this group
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

      // Calculate delivery distance (mock data - in a real app, this would come from geolocation)
      // Using a simple hash of Yritys name to generate consistent distances
      const distanceHash = companyName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
      const deliveryDistance = Math.round((distanceHash % 50) + 15) // Distance between 15-65 km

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
}

export const tendersData: Tender[] = [
  {
    id: '1',
    title: 'Puiden ja pensaiden istutus ja nurmikon perustus',
    description: 'Tarvitsen seuraavat materiaalit pihan kunnostukseen: 25 m² noppakivet, 10 m³ multaa, 200 m² siirtonurmea, 50 kg lannoitetta, 5 kpl pensaita ja 20 kpl kukkia.',
    createdAt: '2026-01-15',
    requestsSent: 8,
    quotesReceived: 5, // Will be calculated dynamically, but keeping for backward compatibility
    status: 'open',
    requiredItems: [
      { type: 'noppakivet', name: 'Noppakivet', quantity: 25, unit: 'm²' },
      { type: 'multa', name: 'Multa', quantity: 10, unit: 'm³' },
      { type: 'nurmikko', name: 'Nurmikko (siirtonurmi)', quantity: 200, unit: 'm²' },
      { type: 'lannoite', name: 'Lannoite', quantity: 50, unit: 'kg' },
      { type: 'pensaat', name: 'Pensaat', quantity: 5, unit: 'kpl' },
      { type: 'kukat', name: 'Kukat', quantity: 20, unit: 'kpl' }
    ],
    companyOffers: [
      // Noppakivet offers (first item)
      { id: 'o1', companyName: 'Yritys A', itemType: 'noppakivet', itemName: 'Noppakivet', price: 32, deliveryCostPerItem: 150, deliveryCostPerGroup: 200, deliveryDate: '2026-02-15', status: 'received' },
      { id: 'o2', companyName: 'Yritys B', itemType: 'noppakivet', itemName: 'Noppakivet', price: 30, deliveryCostPerItem: 120, deliveryCostPerGroup: 180, deliveryDate: '2026-02-14', status: 'received' },
      { id: 'o3', companyName: 'Yritys C', itemType: 'noppakivet', itemName: 'Noppakivet', price: 35, deliveryCostPerItem: 180, deliveryCostPerGroup: 220, deliveryDate: '2026-02-16', status: 'received' },
      
      // Multa offers - make Yritys D cheapest (10m³ * 38 = 380 vs 48*10=480, savings of 100, delivery 250 vs 150, net savings ~80)
      { id: 'o4', companyName: 'Yritys A', itemType: 'multa', itemName: 'Multa (irtokuutio)', price: 50, deliveryCostPerItem: 150, deliveryCostPerGroup: 200, deliveryDate: '2026-02-18', status: 'received' },
      { id: 'o5', companyName: 'Yritys B', itemType: 'multa', itemName: 'Multa (irtokuutio)', price: 48, deliveryCostPerItem: 100, deliveryCostPerGroup: 150, deliveryDate: '2026-02-17', status: 'received' },
      { id: 'o6', companyName: 'Yritys D', itemType: 'multa', itemName: 'Multa (irtokuutio)', price: 38, deliveryCostPerItem: 200, deliveryCostPerGroup: 250, deliveryDate: '2026-02-20', status: 'received' },
      
      // Nurmikko offers - make Yritys E cheapest (200m² * 12 = 2400 vs 14.5*200=2900, savings 500, delivery 250 vs 150, net savings ~350)
      { id: 'o7', companyName: 'Yritys A', itemType: 'nurmikko', itemName: 'Nurmikko (siirtonurmi)', price: 15, deliveryCostPerItem: 150, deliveryCostPerGroup: 200, deliveryDate: '2026-02-19', status: 'received' },
      { id: 'o8', companyName: 'Yritys B', itemType: 'nurmikko', itemName: 'Nurmikko (siirtonurmi)', price: 14.5, deliveryCostPerItem: 100, deliveryCostPerGroup: 150, deliveryDate: '2026-02-18', status: 'received' },
      { id: 'o9', companyName: 'Yritys E', itemType: 'nurmikko', itemName: 'Nurmikko (siirtonurmi)', price: 12, deliveryCostPerItem: 200, deliveryCostPerGroup: 250, deliveryDate: '2026-02-21', status: 'received' },
      
      // Lannoite offers - make Yritys C cheapest (50kg * 4.5 = 225 vs 5.8*50=290, savings 65, delivery 70 vs 50, net savings ~45)
      { id: 'o10', companyName: 'Yritys A', itemType: 'lannoite', itemName: 'Lannoite (orgaaninen)', price: 6, deliveryCostPerItem: 50, deliveryCostPerGroup: 60, deliveryDate: '2026-02-20', status: 'received' },
      { id: 'o11', companyName: 'Yritys B', itemType: 'lannoite', itemName: 'Lannoite (orgaaninen)', price: 5.8, deliveryCostPerItem: 40, deliveryCostPerGroup: 50, deliveryDate: '2026-02-19', status: 'received' },
      { id: 'o12', companyName: 'Yritys C', itemType: 'lannoite', itemName: 'Lannoite (orgaaninen)', price: 4.5, deliveryCostPerItem: 60, deliveryCostPerGroup: 70, deliveryDate: '2026-02-22', status: 'received' },
      
      // Pensaat offers - make Yritys D cheapest (5kpl * 68 = 340 vs 76*5=380, savings 40, delivery 120 vs 90, net savings ~10)
      { id: 'o13', companyName: 'Yritys A', itemType: 'pensaat', itemName: 'Pensaat (versopensas)', price: 80, deliveryCostPerItem: 80, deliveryCostPerGroup: 100, deliveryDate: '2026-02-21', status: 'received' },
      { id: 'o14', companyName: 'Yritys B', itemType: 'pensaat', itemName: 'Pensaat (versopensas)', price: 76, deliveryCostPerItem: 70, deliveryCostPerGroup: 90, deliveryDate: '2026-02-20', status: 'received' },
      { id: 'o15', companyName: 'Yritys D', itemType: 'pensaat', itemName: 'Pensaat (versopensas)', price: 68, deliveryCostPerItem: 100, deliveryCostPerGroup: 120, deliveryDate: '2026-02-23', status: 'received' },
      
      // Kukat offers - make Yritys E cheapest (20kpl * 9 = 180 vs 11.5*20=230, savings 50, delivery 90 vs 60, net savings ~20)
      { id: 'o16', companyName: 'Yritys A', itemType: 'kukat', itemName: 'Kukat', price: 12, deliveryCostPerItem: 60, deliveryCostPerGroup: 70, deliveryDate: '2026-02-22', status: 'received' },
      { id: 'o17', companyName: 'Yritys B', itemType: 'kukat', itemName: 'Kukat', price: 11.5, deliveryCostPerItem: 50, deliveryCostPerGroup: 60, deliveryDate: '2026-02-21', status: 'received' },
      { id: 'o18', companyName: 'Yritys E', itemType: 'kukat', itemName: 'Kukat', price: 9, deliveryCostPerItem: 80, deliveryCostPerGroup: 90, deliveryDate: '2026-02-24', status: 'received' },
    ]
  },
  {
    id: '2',
    title: 'Terassin rakentaminen',
    description: 'Tarvitsen seuraavat materiaalit uuden puuterassin rakentamiseen: 20 m² painekyllästettyä terassilautaa, 2 m³ kiviä perustukseen, 1 m³ hiekkaa täytteeksi ja 20 m² noppakiviä.',
    createdAt: '2026-01-20',
    requestsSent: 6,
    quotesReceived: 6, // Will be calculated dynamically, but keeping for backward compatibility
    status: 'open',
    requiredItems: [
      { type: 'terassilauta', name: 'Terassilauta (painekyllästetty)', quantity: 20, unit: 'm²' },
      { type: 'kivet', name: 'Kivet (perustus)', quantity: 2, unit: 'm³' },
      { type: 'hiekka', name: 'Hiekka (täyte)', quantity: 1, unit: 'm³' },
      { type: 'noppakivet', name: 'Noppakivet', quantity: 20, unit: 'm²' }
    ],
    companyOffers: [
      // Terassilauta offers
      { id: 'o22', companyName: 'Yritys F', itemType: 'terassilauta', itemName: 'Terassilauta (painekyllästetty)', price: 80, deliveryCostPerItem: 200, deliveryCostPerGroup: 250, deliveryDate: '2026-03-10', status: 'received' },
      { id: 'o23', companyName: 'Yritys G', itemType: 'terassilauta', itemName: 'Terassilauta (painekyllästetty)', price: 75, deliveryCostPerItem: 150, deliveryCostPerGroup: 200, deliveryDate: '2026-03-08', status: 'received' },
      { id: 'o24', companyName: 'Yritys H', itemType: 'terassilauta', itemName: 'Terassilauta (painekyllästetty)', price: 85, deliveryCostPerItem: 250, deliveryCostPerGroup: 300, deliveryDate: '2026-03-12', status: 'received' },
      
      // Kivet offers
      { id: 'o25', companyName: 'Yritys I', itemType: 'kivet', itemName: 'Kivet (perustus)', price: 120, deliveryCostPerItem: 180, deliveryCostPerGroup: 220, deliveryDate: '2026-03-11', status: 'received' },
      { id: 'o26', companyName: 'Yritys J', itemType: 'kivet', itemName: 'Kivet (perustus)', price: 110, deliveryCostPerItem: 160, deliveryCostPerGroup: 200, deliveryDate: '2026-03-09', status: 'received' },
      { id: 'o27', companyName: 'Yritys K', itemType: 'kivet', itemName: 'Kivet (perustus)', price: 130, deliveryCostPerItem: 220, deliveryCostPerGroup: 260, deliveryDate: '2026-03-13', status: 'received' },
      
      // Hiekka offers
      { id: 'o28', companyName: 'Yritys F', itemType: 'hiekka', itemName: 'Hiekka (täyte)', price: 35, deliveryCostPerItem: 100, deliveryCostPerGroup: 120, deliveryDate: '2026-03-10', status: 'received' },
      { id: 'o29', companyName: 'Yritys J', itemType: 'hiekka', itemName: 'Hiekka (täyte)', price: 32, deliveryCostPerItem: 90, deliveryCostPerGroup: 110, deliveryDate: '2026-03-09', status: 'received' },
      { id: 'o30', companyName: 'Yritys H', itemType: 'hiekka', itemName: 'Hiekka (täyte)', price: 38, deliveryCostPerItem: 110, deliveryCostPerGroup: 130, deliveryDate: '2026-03-12', status: 'received' },
      
      // Noppakivet offers
      { id: 'o31', companyName: 'Yritys F', itemType: 'noppakivet', itemName: 'Noppakivet', price: 32, deliveryCostPerItem: 200, deliveryCostPerGroup: 250, deliveryDate: '2026-03-15', status: 'received' },
      { id: 'o32', companyName: 'Yritys G', itemType: 'noppakivet', itemName: 'Noppakivet', price: 30, deliveryCostPerItem: 150, deliveryCostPerGroup: 200, deliveryDate: '2026-03-13', status: 'received' },
      { id: 'o33', companyName: 'Yritys H', itemType: 'noppakivet', itemName: 'Noppakivet', price: 35, deliveryCostPerItem: 250, deliveryCostPerGroup: 300, deliveryDate: '2026-03-17', status: 'received' }
    ]
  }
]

export function getTenderById(id: string): Tender | undefined {
  return tendersData.find(tender => tender.id === id)
}

export function getCheapestQuotes(tender: Tender, count: number = 3): CombinedQuote[] {
  const allCombinations = calculateOptimalCombinations(tender.requiredItems, tender.companyOffers)
  return allCombinations.slice(0, count)
}

export function getQuoteById(tender: Tender, quoteId: string): CombinedQuote | undefined {
  const allCombinations = calculateOptimalCombinations(tender.requiredItems, tender.companyOffers)
  return allCombinations.find(quote => quote.id === quoteId)
}

export function getUniqueCompaniesCount(tender: Tender): number {
  const uniqueCompanies = new Set<string>()
  tender.companyOffers
    .filter(offer => offer.status === 'received')
    .forEach(offer => uniqueCompanies.add(offer.companyName))
  return uniqueCompanies.size
}

export function getPriceVariance(tender: Tender): { cheapest: number; mostExpensive: number; average: number; savings: number; savingsPercent: number } | null {
  const allCombinations = calculateOptimalCombinations(tender.requiredItems, tender.companyOffers)
  if (allCombinations.length === 0) return null
  
  const prices = allCombinations.map(quote => quote.totalPrice)
  const cheapest = Math.min(...prices)
  const mostExpensive = Math.max(...prices)
  const average = prices.reduce((sum, price) => sum + price, 0) / prices.length
  const savings = average - cheapest
  const savingsPercent = average > 0 ? Math.round((savings / average) * 100) : 0
  
  return { cheapest, mostExpensive, average, savings, savingsPercent }
}
