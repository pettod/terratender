'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ordersData, OrderStatus } from '@/data/orders'
import { translateTenderTitle } from '@/translations/tenders'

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

export default function Orders() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Orders
          </h1>
          <p className="text-xl text-black font-light text-center max-w-2xl mx-auto mb-12">
            View all your orders and their status here
          </p>

          <div className="max-w-5xl mx-auto">
            {ordersData.length === 0 ? (
              <div className="bg-white rounded-2xl border border-green-600/70 p-8 md:p-12">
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
                  <h2 className="text-2xl font-semibold text-black mb-4">
                    No orders yet
                  </h2>
                  <p className="text-black font-light mb-8">
                    When you accept your first quote, it will appear here.
                  </p>
                  <Link
                    href="/en/tenders"
                    className="inline-block bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-100"
                  >
                    Go to tenders
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-green-600/70 overflow-hidden">
                {ordersData.map((order, index) => (
                  <Link
                    key={order.id}
                    href={`/en/orders/${order.id}`}
                    className="block px-6 md:px-8 py-6 md:py-8 hover:bg-gray-50 transition-colors duration-100 cursor-pointer border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <h2 className="text-xl md:text-2xl font-bold text-black mb-3">
                          {translateTenderTitle(order.tenderTitle, 'en')}
                        </h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                          <div>
                            <p className="text-sm text-black font-light mb-1">Order date</p>
                            <p className="text-black font-medium">
                              {new Date(order.orderDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-black font-light mb-1">Delivery date</p>
                            <p className="text-black font-medium">
                              {new Date(order.deliveryDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-black font-light mb-1">Products</p>
                            <p className="text-black font-medium">
                              {order.itemsCount} items
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-black font-light mb-1">Suppliers</p>
                            <p className="text-black font-medium">
                              {order.companiesCount} companies
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="md:text-right">
                        <p className="text-2xl md:text-3xl font-bold text-black">
                          {order.totalPrice.toLocaleString('en-US', {
                            style: 'currency',
                            currency: 'EUR'
                          })}
                        </p>
                        <div className="mt-3 flex md:justify-end">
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
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
