'use client'

import Link from 'next/link'
import { useRef, useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import TextareaWithAttachment from '@/components/TextareaWithAttachment'

export default function NewTender() {
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const nimiRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const addressRef = useRef<HTMLInputElement>(null)
  const postalCodeRef = useRef<HTMLInputElement>(null)
  const cityRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('')

  const categories = [
    'Piha- tai maisemasuunnittelu',
    'Tuotteiden osto',
    'Urakointi',
    'Tuotteiden osto ja urakointi'
  ]

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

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

    if (!selectedCategory) {
      newErrors.category = 'Tämä kenttä on pakollinen'
    }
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
      setIsSubmitted(true)
      console.log('Form submitted successfully')
    }
  }

  return (
    <main className="min-h-screen bg-green-50/30">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Tarjouspyyntökilpailutus
          </h1>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
          Täytä vain alla oleva lomake ja me hoidamme puolestasi paikallisten yritysten etsimisen ja kilpailuttamisen.
          </p>

          <div className="max-w-4xl mx-auto animate-fade-in">
          {isSubmitted ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 text-center">
              <div className="mb-6">
                <svg
                  className="mx-auto h-16 w-16 text-green-600 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Tarjouspyyntösi on lähetetty!
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Tarjouspyyntösi lähetetään nyt paikallisille yrityksille tarjouksia varten. 
                Seuraa kilpailutuksen etenemistä <Link href="/tenders" className="text-green-600 hover:text-green-700 underline font-medium">täältä</Link>.
              </p>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12">
                <div className="mb-6" ref={dropdownRef}>
                  <label className="block text-gray-900 font-medium mb-2">
                    Kategoria *
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className={`w-full px-4 py-3 rounded-xl border text-left text-gray-900 flex items-center justify-between ${
                        errors.category
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-gray-200 hover:border-green-500 focus:border-green-500'
                      } focus:outline-none focus:ring-0 focus:shadow-none transition-colors duration-300`}
                    >
                      <span className={selectedCategory ? 'text-gray-900' : 'text-gray-400'}>
                        {selectedCategory || 'Valitse kategoria'}
                      </span>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                          isDropdownOpen ? 'transform rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isDropdownOpen && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                        {categories.map((category) => (
                          <button
                            key={category}
                            type="button"
                            onClick={() => {
                              setSelectedCategory(category)
                              setIsDropdownOpen(false)
                              clearError('category')
                            }}
                            className="w-full px-4 py-3 text-left text-gray-900 hover:bg-green-50 transition-colors duration-200"
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {errors.category && (
                    <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-gray-900 font-medium mb-2">
                    Pyydän tarjouksen seuraavista tuotteista tai palveluista *
                  </label>
                  <TextareaWithAttachment
                    ref={messageRef}
                    onChange={() => clearError('message')}
                    error={!!errors.message}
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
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

                  <div>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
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

                  <div>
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
                </div>

                <div className="text-center">
                  <button
                    onClick={handleSubmit}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold transition-colors duration-200"
                  >
                    Kilpailuta
                  </button>
                </div>
              </div>
            </>
          )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

