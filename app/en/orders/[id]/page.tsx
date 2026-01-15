'use client'

import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getOrderById, OrderStatus } from '@/data/orders'
import { translateTenderTitle, translateTenderDescription, translateItemName, translateCompanyName } from '@/translations/tenders'

function getStatusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    pending: 'Pending confirmation',
    confirmed: 'Confirmed',
    in_progress: 'In progress',
    delivered: 'Delivered',
    completed: 'Completed'
  }
  return labels[status]
}

function getStatusColor(status: OrderStatus): string {
  const colors: Record<OrderStatus, string> = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
    in_progress: 'bg-orange-100 text-orange-800 border-orange-200',
    delivered: 'bg-purple-100 text-purple-800 border-purple-200',
    completed: 'bg-green-100 text-green-800 border-green-200'
  }
  return colors[status]
}

export default function OrderDetail() {
  const params = useParams()
  const orderId = params.id as string
  
  const order = getOrderById(orderId)

  if (!order) {
    return (
      <main className="min-h-screen bg-green-50/30">
        <Navbar />
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-black mb-4">Order not found</h1>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  const quote = order.quote

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl border border-green-600/70 p-6 md:p-8 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="text-sm text-black font-light mb-2">
                  <span>Tender created: {new Date(order.tenderCreatedAt).toLocaleDateString('en-US')}</span>
                  <span className="mx-2">•</span>
                  <span>Order placed: {new Date(order.orderDate).toLocaleDateString('en-US')}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
                  {translateTenderTitle(order.tenderTitle, 'en')}
                </h1>
                <p className="text-black font-light mb-6">
                  {translateTenderDescription(order.tenderDescription, 'en')}
                </p>
              </div>
              <div className="ml-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(
                    order.status
                  )}`}
                >
                  {getStatusLabel(order.status)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-green-600/70 p-6 md:p-8 mb-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-black">
                Order Details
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
                      {quote.items.map((item, index) => {
                        // Find the delivery group for this item to get the actual delivery cost
                        const deliveryGroup = quote.deliveryGroups.find(g => 
                          g.companyName === item.companyName
                        )
                        
                        // If multiple items from same company, divide shared cost, otherwise use individual cost
                        const itemDeliveryCost = deliveryGroup 
                          ? (deliveryGroup.items.length > 1 
                              ? deliveryGroup.deliveryCost / deliveryGroup.items.length
                              : item.deliveryCost)
                          : item.deliveryCost
                        
                        return (
                          <tr 
                            key={index} 
                            className="border-b border-gray-100"
                          >
                            <td className="py-3 pr-4 text-black font-light">{translateItemName(item.itemName, 'en')}</td>
                            <td className="py-3 pr-4 text-black font-light">{item.quantity} {item.unit}</td>
                            <td className="py-3 pr-4 text-black font-light">{translateCompanyName(item.companyName, 'en')}</td>
                            <td className="py-3 pr-4 text-right text-black font-light">
                              {item.pricePerUnit.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                            </td>
                            <td className="py-3 pr-4 text-right text-black font-light">
                              {itemDeliveryCost > 0 ? (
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
                {quote.deliveryGroups.map((group, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-medium text-black">
                          {translateCompanyName(group.companyName, 'en')}
                        </span>
                        <p className="text-sm mt-1 text-black font-light">
                          Delivery date: {new Date(group.deliveryDate).toLocaleDateString('en-US')}
                        </p>
                        <p className="text-xs mt-1 text-black font-light">
                          Products: {group.items.map(i => translateItemName(i.itemName, 'en')).join(', ')}
                        </p>
                        <p className="text-xs mt-1 text-black font-light">
                          Distance: {group.deliveryDistance} km
                        </p>
                      </div>
                      <span className="font-medium text-black">
                        {group.deliveryCost.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3">
              <div className="flex justify-between text-black font-light">
                <span>Products total</span>
                <span>{quote.totalItemPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}</span>
              </div>
              <div className="flex justify-between text-black font-light">
                <span>Deliveries total</span>
                <span>{quote.totalDeliveryPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-black pt-3 border-t border-gray-200">
                <span>Total</span>
                <span>{order.totalPrice.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}</span>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <span className="text-black font-light text-sm">Earliest delivery date:</span>
                <span className="ml-2 font-medium text-black">
                  {new Date(quote.earliestDeliveryDate).toLocaleDateString('en-US')}
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  )
}
