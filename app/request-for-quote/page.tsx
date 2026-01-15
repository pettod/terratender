'use client'

import Link from 'next/link'
import { useRef, useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import TextareaWithAttachment from '@/components/TextareaWithAttachment'
import { newTenderTranslations } from '@/translations/new-tender'
import { getLanguageFromPath, getLocalizedPath } from '@/translations/common'

export default function NewTender() {
  const pathname = usePathname()
  const language = getLanguageFromPath(pathname)
  const t = newTenderTranslations[language]
  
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
  const [isTyping, setIsTyping] = useState(false)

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

  const typeText = (element: HTMLInputElement | HTMLTextAreaElement, text: string, speed: number = 30): Promise<void> => {
    return new Promise((resolve) => {
      let index = 0
      element.value = ''
      
      const typeChar = () => {
        if (index < text.length) {
          element.value += text[index]
          // Trigger both input and change events to update React state
          const inputEvent = new Event('input', { bubbles: true })
          const changeEvent = new Event('change', { bubbles: true })
          element.dispatchEvent(inputEvent)
          element.dispatchEvent(changeEvent)
          index++
          setTimeout(typeChar, speed)
        } else {
          resolve()
        }
      }
      
      typeChar()
    })
  }

  const handlePrefill = async () => {
    if (isTyping) return
    
    setIsTyping(true)
    
    // Sample data based on language
    const sampleData = language === 'fi' ? {
      category: 'Tuotteiden osto',
      message: 'Tarvitsen seuraavat materiaalit pihan kunnostukseen: 15 m³ multaa, 300 m² siirtonurmea, 400 noppakiveä ja 200 kpl perennoja.',
      name: 'Matti Meikäläinen',
      email: 'matti.meikalainen@example.com',
      phone: '+358 50 123 4567',
      address: 'Katuosoite 123',
      postalCode: '00100',
      city: 'Helsinki'
    } : {
      category: 'Product purchase',
      message: 'I need the following materials for yard renovation: 15 m³ of soil, 300 m² of sod, 400 paving stones and 200 perennials.',
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+358 50 123 4567',
      address: 'Street Address 123',
      postalCode: '00100',
      city: 'Helsinki'
    }

    // Set category first (no typing needed)
    setSelectedCategory(sampleData.category)
    clearError('category')

    // Type message in textarea
    if (messageRef.current) {
      await typeText(messageRef.current, sampleData.message, 70)
      clearError('message')
    }

    // Type name
    if (nimiRef.current) {
      await typeText(nimiRef.current, sampleData.name, 100)
      clearError('nimi')
    }

    // Type email
    if (emailRef.current) {
      await typeText(emailRef.current, sampleData.email, 100)
      clearError('email')
    }

    // Type phone
    if (phoneRef.current) {
      await typeText(phoneRef.current, sampleData.phone, 100)
      clearError('phone')
    }

    // Type address
    if (addressRef.current) {
      await typeText(addressRef.current, sampleData.address, 100)
      clearError('address')
    }

    // Type postal code
    if (postalCodeRef.current) {
      await typeText(postalCodeRef.current, sampleData.postalCode, 100)
      clearError('postalCode')
    }

    // Type city
    if (cityRef.current) {
      await typeText(cityRef.current, sampleData.city, 100)
      clearError('city')
    }

    setIsTyping(false)
  }

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {}

    if (!selectedCategory) {
      newErrors.category = t.form.required
    }
    if (!messageRef.current?.value.trim()) {
      newErrors.message = t.form.required
    }
    if (!nimiRef.current?.value.trim()) {
      newErrors.nimi = t.form.required
    }
    if (!emailRef.current?.value.trim()) {
      newErrors.email = t.form.required
    }
    if (!phoneRef.current?.value.trim()) {
      newErrors.phone = t.form.required
    }
    if (!addressRef.current?.value.trim()) {
      newErrors.address = t.form.required
    }
    if (!postalCodeRef.current?.value.trim()) {
      newErrors.postalCode = t.form.required
    }
    if (!cityRef.current?.value.trim()) {
      newErrors.city = t.form.required
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitted(true)
      console.log('Form submitted successfully')
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            {t.title}
          </h1>
          <p className="text-xl text-black font-light max-w-xl text-center mx-auto mb-12">
            {t.description}
          </p>

          <div className="max-w-4xl mx-auto">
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
                {t.success.title}
              </h2>
              <p className="text-lg text-black font-light mb-8 max-w-2xl mx-auto">
                {t.success.message}{' '}
                <Link href={getLocalizedPath('/tenders', language)} className="text-green-600 hover:text-green-700 underline font-light">
                  {t.success.linkText}
                </Link>.
              </p>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12">
                <div className="mb-6 flex justify-end">
                  <button
                    type="button"
                    onClick={handlePrefill}
                    disabled={isTyping}
                    className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isTyping ? (language === 'fi' ? 'Täytetään lomaketta...' : 'Filling form...') : (language === 'fi' ? 'Täytä lomake esimerkillä' : 'Fill form with example')}
                  </button>
                </div>
                <div className="mb-6" ref={dropdownRef}>
                  <label className="block text-gray-900 font-medium mb-2">
                    {t.form.category} *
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
                        {selectedCategory || t.form.categoryPlaceholder}
                      </span>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform duration-100 ${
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
                        {t.categories.map((category) => (
                          <button
                            key={category}
                            type="button"
                            onClick={() => {
                              setSelectedCategory(category)
                              setIsDropdownOpen(false)
                              clearError('category')
                            }}
                            className="w-full px-4 py-3 text-left text-gray-900 hover:bg-gray-100 transition-colors duration-100"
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
                    {t.form.productServices} *
                  </label>
                  <TextareaWithAttachment
                    ref={messageRef}
                    onChange={() => clearError('message')}
                    error={!!errors.message}
                    language={language}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                  )}
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-900 font-medium mb-2">
                    {t.form.name} *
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
                      {t.form.email} *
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
                      {t.form.phone} *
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
                    {t.form.deliveryAddress} *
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
                      {t.form.postalCode} *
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
                      {t.form.city} *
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
                    className="bg-green-600 text-white hover:bg-green-700 px-8 py-3 rounded-full font-semibold transition-colors duration-100"
                  >
                    {t.form.submit}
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

