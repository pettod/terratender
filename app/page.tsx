'use client'

import { useRef, useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TextareaWithAttachment from '@/components/TextareaWithAttachment'

export default function Home() {
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const nimiRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const addressRef = useRef<HTMLInputElement>(null)
  const postalCodeRef = useRef<HTMLInputElement>(null)
  const cityRef = useRef<HTMLInputElement>(null)

  const [errors, setErrors] = useState<Record<string, string>>({})

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {}

    if (!messageRef.current?.value.trim()) {
      newErrors.message = 'Tämä kenttä on pakollinen'
    }
    if (!nimiRef.current?.value.trim()) {
      newErrors.nimi = 'Tämä kenttä on pakollinen'
    }
    if (!emailRef.current?.value.trim()) {
      newErrors.email = 'Tämä kenttä on pakollinen'
    }
    if (!phoneRef.current?.value.trim()) {
      newErrors.phone = 'Tämä kenttä on pakollinen'
    }
    if (!addressRef.current?.value.trim()) {
      newErrors.address = 'Tämä kenttä on pakollinen'
    }
    if (!postalCodeRef.current?.value.trim()) {
      newErrors.postalCode = 'Tämä kenttä on pakollinen'
    }
    if (!cityRef.current?.value.trim()) {
      newErrors.city = 'Tämä kenttä on pakollinen'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      // All fields are valid, proceed with submission
      console.log('Form submitted successfully')
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-4xl mx-auto animate-fade-in">
          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Pyydän tarjouksen seuraavista tuotteista tai palveluista *
            </label>
            <TextareaWithAttachment
              ref={messageRef}
              onChange={() => clearError('message')}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">{errors.message}</p>
            )}
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Nimi *
            </label>
            <input
              ref={nimiRef}
              type="text"
              onChange={() => clearError('nimi')}
              className={`w-full px-4 py-3 rounded-xl border text-gray-900 ${
                errors.nimi
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 hover:border-green-500 focus:border-green-500'
              } focus:outline-none focus:ring-0 focus:shadow-none transition-colors duration-300`}
            />
            {errors.nimi && (
              <p className="mt-1 text-sm text-red-600">{errors.nimi}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Sähköpostiosoite *
            </label>
            <input
              ref={emailRef}
              type="email"
              onChange={() => clearError('email')}
              className={`w-full px-4 py-3 rounded-xl border text-gray-900 ${
                errors.email
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 hover:border-green-500 focus:border-green-500'
              } focus:outline-none focus:ring-0 focus:shadow-none transition-colors duration-300`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Puhelinnumero *
            </label>
            <input
              ref={phoneRef}
              type="tel"
              onChange={() => clearError('phone')}
              className={`w-full px-4 py-3 rounded-xl border text-gray-900 ${
                errors.phone
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 hover:border-green-500 focus:border-green-500'
              } focus:outline-none focus:ring-0 focus:shadow-none transition-colors duration-300`}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Toimitusosoite *
            </label>
            <input
              ref={addressRef}
              type="text"
              onChange={() => clearError('address')}
              className={`w-full px-4 py-3 rounded-xl border text-gray-900 ${
                errors.address
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 hover:border-green-500 focus:border-green-500'
              } focus:outline-none focus:ring-0 focus:shadow-none transition-colors duration-300`}
            />
            {errors.address && (
              <p className="mt-1 text-sm text-red-600">{errors.address}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Postinumero *
            </label>
            <input
              ref={postalCodeRef}
              type="text"
              onChange={() => clearError('postalCode')}
              className={`w-full px-4 py-3 rounded-xl border text-gray-900 ${
                errors.postalCode
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 hover:border-green-500 focus:border-green-500'
              } focus:outline-none focus:ring-0 focus:shadow-none transition-colors duration-300`}
            />
            {errors.postalCode && (
              <p className="mt-1 text-sm text-red-600">{errors.postalCode}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Postitoimipaikka *
            </label>
            <input
              ref={cityRef}
              type="text"
              onChange={() => clearError('city')}
              className={`w-full px-4 py-3 rounded-xl border text-gray-900 ${
                errors.city
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 hover:border-green-500 focus:border-green-500'
              } focus:outline-none focus:ring-0 focus:shadow-none transition-colors duration-300`}
            />
            {errors.city && (
              <p className="mt-1 text-sm text-red-600">{errors.city}</p>
            )}
          </div>

          <div className="text-center">
            <button
              onClick={handleSubmit}
              className="bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 border border-gray-700 hover:border-gray-600"
            >
              Kilpailuta
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white">
            © {new Date().getFullYear()} Landscape. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}

