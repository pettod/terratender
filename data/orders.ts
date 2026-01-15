import { CombinedQuote } from './tenders'

export type OrderStatus = 
  | 'pending'      // Order placed, waiting for confirmation
  | 'confirmed'    // Order confirmed by supplier
  | 'in_progress'  // Order being prepared/delivered
  | 'delivered'    // Items delivered
  | 'completed'    // Order fully completed

export interface Order {
  id: string
  tenderId: string
  tenderTitle: string
  tenderDescription: string
  tenderCreatedAt: string
  orderDate: string
  status: OrderStatus
  totalPrice: number
  deliveryDate: string
  itemsCount: number
  companiesCount: number
  quote: CombinedQuote
}

export const ordersData: Order[] = [
  {
    id: 'ord-1',
    tenderId: '1',
    tenderTitle: 'Kesäpuutarhan perustaminen',
    tenderDescription: 'Tilattu kesäpuutarha sisältää nurmikon, pensaat, kukat ja kastelujärjestelmän. Toimitus alkaa helmikuun puolivälistä.',
    tenderCreatedAt: '2026-01-10',
    orderDate: '2026-01-18',
    status: 'in_progress',
    totalPrice: 5395,
    deliveryDate: '2026-02-20',
    itemsCount: 7,
    companiesCount: 4,
    quote: {
      id: 'combo-1',
      items: [
        {
          itemType: 'kivet',
          itemName: 'Noppakivet',
          quantity: 25,
          unit: 'm²',
          companyName: 'Kivipiha Oy',
          pricePerUnit: 30,
          totalPrice: 750,
          deliveryCost: 120,
          sharedDeliveryCost: 180,
          deliveryDate: '2026-02-14'
        },
        {
          itemType: 'multa',
          itemName: 'Multa (irtokuutio)',
          quantity: 10,
          unit: 'm³',
          companyName: 'Multa-Express',
          pricePerUnit: 38,
          totalPrice: 380,
          deliveryCost: 200,
          sharedDeliveryCost: 250,
          deliveryDate: '2026-02-20'
        },
        {
          itemType: 'nurmikko',
          itemName: 'Nurmikko (siirtonurmi)',
          quantity: 200,
          unit: 'm²',
          companyName: 'Nurmikkofarmi',
          pricePerUnit: 12,
          totalPrice: 2400,
          deliveryCost: 200,
          sharedDeliveryCost: 250,
          deliveryDate: '2026-02-21'
        },
        {
          itemType: 'lannoite',
          itemName: 'Lannoite (orgaaninen)',
          quantity: 50,
          unit: 'kg',
          companyName: 'Lannoitekeskus',
          pricePerUnit: 4.5,
          totalPrice: 225,
          deliveryCost: 60,
          sharedDeliveryCost: 70,
          deliveryDate: '2026-02-22'
        },
        {
          itemType: 'pensaat',
          itemName: 'Pensaat (versopensas)',
          quantity: 5,
          unit: 'kpl',
          companyName: 'Multa-Express',
          pricePerUnit: 68,
          totalPrice: 340,
          deliveryCost: 100,
          sharedDeliveryCost: 120,
          deliveryDate: '2026-02-23'
        },
        {
          itemType: 'kukat',
          itemName: 'Kukat',
          quantity: 20,
          unit: 'kpl',
          companyName: 'Nurmikkofarmi',
          pricePerUnit: 9,
          totalPrice: 180,
          deliveryCost: 80,
          sharedDeliveryCost: 90,
          deliveryDate: '2026-02-24'
        },
        {
          itemType: 'kivet',
          itemName: 'Noppakivet',
          quantity: 15,
          unit: 'm²',
          companyName: 'Kivipiha Oy',
          pricePerUnit: 30,
          totalPrice: 450,
          deliveryCost: 90,
          sharedDeliveryCost: 110,
          deliveryDate: '2026-02-24'
        }
      ],
      deliveryGroups: [
        {
          companyName: 'Kivipiha Oy',
          items: [
            {
              itemType: 'kivet',
              itemName: 'Noppakivet',
              quantity: 25,
              unit: 'm²',
              companyName: 'Kivipiha Oy',
              pricePerUnit: 30,
              totalPrice: 750,
              deliveryCost: 120,
              sharedDeliveryCost: 180,
              deliveryDate: '2026-02-14'
            },
            {
              itemType: 'kivet',
              itemName: 'Noppakivet',
              quantity: 15,
              unit: 'm²',
              companyName: 'Kivipiha Oy',
              pricePerUnit: 30,
              totalPrice: 450,
              deliveryCost: 90,
              sharedDeliveryCost: 110,
              deliveryDate: '2026-02-24'
            }
          ],
          deliveryCost: 110,
          deliveryDate: '2026-02-14',
          deliveryDistance: 28
        },
        {
          companyName: 'Multa-Express',
          items: [
            {
              itemType: 'multa',
              itemName: 'Multa (irtokuutio)',
              quantity: 10,
              unit: 'm³',
              companyName: 'Multa-Express',
              pricePerUnit: 38,
              totalPrice: 380,
              deliveryCost: 200,
              sharedDeliveryCost: 250,
              deliveryDate: '2026-02-20'
            },
            {
              itemType: 'pensaat',
              itemName: 'Pensaat (versopensas)',
              quantity: 5,
              unit: 'kpl',
              companyName: 'Multa-Express',
              pricePerUnit: 68,
              totalPrice: 340,
              deliveryCost: 100,
              sharedDeliveryCost: 120,
              deliveryDate: '2026-02-23'
            }
          ],
          deliveryCost: 250,
          deliveryDate: '2026-02-20',
          deliveryDistance: 42
        },
        {
          companyName: 'Nurmikkofarmi',
          items: [
            {
              itemType: 'nurmikko',
              itemName: 'Nurmikko (siirtonurmi)',
              quantity: 200,
              unit: 'm²',
              companyName: 'Nurmikkofarmi',
              pricePerUnit: 12,
              totalPrice: 2400,
              deliveryCost: 200,
              sharedDeliveryCost: 250,
              deliveryDate: '2026-02-21'
            },
            {
              itemType: 'kukat',
              itemName: 'Kukat',
              quantity: 20,
              unit: 'kpl',
              companyName: 'Nurmikkofarmi',
              pricePerUnit: 9,
              totalPrice: 180,
              deliveryCost: 80,
              sharedDeliveryCost: 90,
              deliveryDate: '2026-02-24'
            }
          ],
          deliveryCost: 250,
          deliveryDate: '2026-02-21',
          deliveryDistance: 35
        },
        {
          companyName: 'Lannoitekeskus',
          items: [
            {
              itemType: 'lannoite',
              itemName: 'Lannoite (orgaaninen)',
              quantity: 50,
              unit: 'kg',
              companyName: 'Lannoitekeskus',
              pricePerUnit: 4.5,
              totalPrice: 225,
              deliveryCost: 60,
              sharedDeliveryCost: 70,
              deliveryDate: '2026-02-22'
            }
          ],
          deliveryCost: 60,
          deliveryDate: '2026-02-22',
          deliveryDistance: 19
        }
      ],
      totalItemPrice: 4725,
      totalDeliveryPrice: 670,
      totalPrice: 5395,
      earliestDeliveryDate: '2026-02-14'
    }
  },
  {
    id: 'ord-2',
    tenderId: '2',
    tenderTitle: 'Takapihan terassiremontti',
    tenderDescription: 'Tilattu uusi puuterassi takapihalle. Sisältää terassilaudat ja perustuskivet. Toimitus maaliskuussa.',
    tenderCreatedAt: '2026-01-18',
    orderDate: '2026-01-22',
    status: 'confirmed',
    totalPrice: 2952,
    deliveryDate: '2026-03-09',
    itemsCount: 4,
    companiesCount: 2,
    quote: {
      id: 'combo-2',
      items: [
        {
          itemType: 'terassilauta',
          itemName: 'Terassilauta (painekyllästetty)',
          quantity: 20,
          unit: 'm²',
          companyName: 'Terassimestarit',
          pricePerUnit: 75,
          totalPrice: 1500,
          deliveryCost: 150,
          sharedDeliveryCost: 200,
          deliveryDate: '2026-03-08'
        },
        {
          itemType: 'kivet',
          itemName: 'Kivet (perustus)',
          quantity: 2,
          unit: 'm³',
          companyName: 'Kivirakentajat',
          pricePerUnit: 110,
          totalPrice: 220,
          deliveryCost: 160,
          sharedDeliveryCost: 200,
          deliveryDate: '2026-03-09'
        },
        {
          itemType: 'hiekka',
          itemName: 'Hiekka (täyte)',
          quantity: 1,
          unit: 'm³',
          companyName: 'Kivirakentajat',
          pricePerUnit: 32,
          totalPrice: 32,
          deliveryCost: 90,
          sharedDeliveryCost: 110,
          deliveryDate: '2026-03-09'
        },
        {
          itemType: 'kivet',
          itemName: 'Noppakivet',
          quantity: 20,
          unit: 'm²',
          companyName: 'Terassimestarit',
          pricePerUnit: 30,
          totalPrice: 600,
          deliveryCost: 150,
          sharedDeliveryCost: 200,
          deliveryDate: '2026-03-13'
        }
      ],
      deliveryGroups: [
        {
          companyName: 'Terassimestarit',
          items: [
            {
              itemType: 'terassilauta',
              itemName: 'Terassilauta (painekyllästetty)',
              quantity: 20,
              unit: 'm²',
              companyName: 'Terassimestarit',
              pricePerUnit: 75,
              totalPrice: 1500,
              deliveryCost: 150,
              sharedDeliveryCost: 200,
              deliveryDate: '2026-03-08'
            },
            {
              itemType: 'kivet',
              itemName: 'Noppakivet',
              quantity: 20,
              unit: 'm²',
              companyName: 'Terassimestarit',
              pricePerUnit: 30,
              totalPrice: 600,
              deliveryCost: 150,
              sharedDeliveryCost: 200,
              deliveryDate: '2026-03-13'
            }
          ],
          deliveryCost: 200,
          deliveryDate: '2026-03-08',
          deliveryDistance: 22
        },
        {
          companyName: 'Kivirakentajat',
          items: [
            {
              itemType: 'kivet',
              itemName: 'Kivet (perustus)',
              quantity: 2,
              unit: 'm³',
              companyName: 'Kivirakentajat',
              pricePerUnit: 110,
              totalPrice: 220,
              deliveryCost: 160,
              sharedDeliveryCost: 200,
              deliveryDate: '2026-03-09'
            },
            {
              itemType: 'hiekka',
              itemName: 'Hiekka (täyte)',
              quantity: 1,
              unit: 'm³',
              companyName: 'Kivirakentajat',
              pricePerUnit: 32,
              totalPrice: 32,
              deliveryCost: 90,
              sharedDeliveryCost: 110,
              deliveryDate: '2026-03-09'
            }
          ],
          deliveryCost: 200,
          deliveryDate: '2026-03-09',
          deliveryDistance: 31
        }
      ],
      totalItemPrice: 2352,
      totalDeliveryPrice: 400,
      totalPrice: 2752,
      earliestDeliveryDate: '2026-03-08'
    }
  },
  {
    id: 'ord-3',
    tenderId: '1',
    tenderTitle: 'Pihan viherrakentaminen',
    tenderDescription: 'Valmis tilaus pihan viherrakentamisesta. Sisältää multaa, nurmikon, pensaita, kukkia ja lannoitetta. Toimitettu helmikuussa.',
    tenderCreatedAt: '2026-01-05',
    orderDate: '2026-01-10',
    status: 'completed',
    totalPrice: 3630.5,
    deliveryDate: '2026-02-05',
    itemsCount: 5,
    companiesCount: 3,
    quote: {
      id: 'combo-3',
      items: [
        {
          itemType: 'multa',
          itemName: 'Multa (irtokuutio)',
          quantity: 8,
          unit: 'm³',
          companyName: 'Vihertekniikka Oy',
          pricePerUnit: 50,
          totalPrice: 400,
          deliveryCost: 150,
          sharedDeliveryCost: 200,
          deliveryDate: '2026-02-03'
        },
        {
          itemType: 'nurmikko',
          itemName: 'Nurmikko (siirtonurmi)',
          quantity: 150,
          unit: 'm²',
          companyName: 'Vihertekniikka Oy',
          pricePerUnit: 15,
          totalPrice: 2250,
          deliveryCost: 150,
          sharedDeliveryCost: 200,
          deliveryDate: '2026-02-04'
        },
        {
          itemType: 'pensaat',
          itemName: 'Pensaat (versopensas)',
          quantity: 3,
          unit: 'kpl',
          companyName: 'Kivipiha Oy',
          pricePerUnit: 76,
          totalPrice: 228,
          deliveryCost: 70,
          sharedDeliveryCost: 90,
          deliveryDate: '2026-02-05'
        },
        {
          itemType: 'kukat',
          itemName: 'Kukat',
          quantity: 15,
          unit: 'kpl',
          companyName: 'Kivipiha Oy',
          pricePerUnit: 11.5,
          totalPrice: 172.5,
          deliveryCost: 50,
          sharedDeliveryCost: 60,
          deliveryDate: '2026-02-05'
        },
        {
          itemType: 'lannoite',
          itemName: 'Lannoite (orgaaninen)',
          quantity: 40,
          unit: 'kg',
          companyName: 'Lannoitekeskus',
          pricePerUnit: 6,
          totalPrice: 240,
          deliveryCost: 50,
          sharedDeliveryCost: 60,
          deliveryDate: '2026-02-06'
        }
      ],
      deliveryGroups: [
        {
          companyName: 'Vihertekniikka Oy',
          items: [
            {
              itemType: 'multa',
              itemName: 'Multa (irtokuutio)',
              quantity: 8,
              unit: 'm³',
              companyName: 'Vihertekniikka Oy',
              pricePerUnit: 50,
              totalPrice: 400,
              deliveryCost: 150,
              sharedDeliveryCost: 200,
              deliveryDate: '2026-02-03'
            },
            {
              itemType: 'nurmikko',
              itemName: 'Nurmikko (siirtonurmi)',
              quantity: 150,
              unit: 'm²',
              companyName: 'Vihertekniikka Oy',
              pricePerUnit: 15,
              totalPrice: 2250,
              deliveryCost: 150,
              sharedDeliveryCost: 200,
              deliveryDate: '2026-02-04'
            }
          ],
          deliveryCost: 200,
          deliveryDate: '2026-02-03',
          deliveryDistance: 18
        },
        {
          companyName: 'Kivipiha Oy',
          items: [
            {
              itemType: 'pensaat',
              itemName: 'Pensaat (versopensas)',
              quantity: 3,
              unit: 'kpl',
              companyName: 'Kivipiha Oy',
              pricePerUnit: 76,
              totalPrice: 228,
              deliveryCost: 70,
              sharedDeliveryCost: 90,
              deliveryDate: '2026-02-05'
            },
            {
              itemType: 'kukat',
              itemName: 'Kukat',
              quantity: 15,
              unit: 'kpl',
              companyName: 'Kivipiha Oy',
              pricePerUnit: 11.5,
              totalPrice: 172.5,
              deliveryCost: 50,
              sharedDeliveryCost: 60,
              deliveryDate: '2026-02-05'
            }
          ],
          deliveryCost: 90,
          deliveryDate: '2026-02-05',
          deliveryDistance: 28
        },
        {
          companyName: 'Lannoitekeskus',
          items: [
            {
              itemType: 'lannoite',
              itemName: 'Lannoite (orgaaninen)',
              quantity: 40,
              unit: 'kg',
              companyName: 'Lannoitekeskus',
              pricePerUnit: 6,
              totalPrice: 240,
              deliveryCost: 50,
              sharedDeliveryCost: 60,
              deliveryDate: '2026-02-06'
            }
          ],
          deliveryCost: 50,
          deliveryDate: '2026-02-06',
          deliveryDistance: 19
        }
      ],
      totalItemPrice: 3290.5,
      totalDeliveryPrice: 340,
      totalPrice: 3630.5,
      earliestDeliveryDate: '2026-02-03'
    }
  }
]

export function getOrderById(id: string): Order | undefined {
  return ordersData.find(order => order.id === id)
}

export function getOrdersByStatus(status: OrderStatus): Order[] {
  return ordersData.filter(order => order.status === status)
}

