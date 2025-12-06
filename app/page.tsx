'use client'

import Link from 'next/link'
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
  const [isSubmitted, setIsSubmitted] = useState(false)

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
      setIsSubmitted(true)
      console.log('Form submitted successfully')
    }
  }

  return (
    <main className="min-h-screen bg-green-50/30">
      <Navbar />
      <Hero />

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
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
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">Tarjouspyyntö</h2>
              <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12">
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
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-200"
            >
              Kilpailuta
            </button>
          </div>
          </div>
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <Link
                href="/"
                className="flex items-center gap-2 mb-4 text-2xl font-bold text-white hover:text-green-100 transition-colors duration-200"
              >
                <span className="text-2xl">🌳</span>
                <span>TerraTender</span>
              </Link>
              <p className="text-green-100 text-sm mb-4">
                Yhteydenottopalvelu maanrakennus- ja maisemointiprojekteihin. Kilpailuta projektisi kymmenien paikallisten yritysten kesken.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-green-100">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:info@terratender.fi" className="hover:text-white transition-colors">
                    info@terratender.fi
                  </a>
                </div>
                <div className="flex items-center gap-2 text-green-100">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+358501234567" className="hover:text-white transition-colors">
                    +358 50 123 4567
                  </a>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Navigointi</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-green-100 hover:text-white transition-colors text-sm">
                    Koti
                  </Link>
                </li>
                <li>
                  <Link href="/kilpailutukset" className="text-green-100 hover:text-white transition-colors text-sm">
                    Kilpailutukset
                  </Link>
                </li>
                <li>
                  <Link href="/tilaukset" className="text-green-100 hover:text-white transition-colors text-sm">
                    Tilaukset
                  </Link>
                </li>
                <li>
                  <Link href="/uusi-kilpailutus" className="text-green-100 hover:text-white transition-colors text-sm">
                    Uusi kilpailutus
                  </Link>
                </li>
                <li>
                  <Link href="/apua" className="text-green-100 hover:text-white transition-colors text-sm">
                    Apua
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal & Support */}
            <div>
              <h3 className="text-white font-semibold mb-4">Tuki</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/apua" className="text-green-100 hover:text-white transition-colors text-sm">
                    Usein kysytyt kysymykset
                  </Link>
                </li>
                <li>
                  <Link href="/yhteystiedot" className="text-green-100 hover:text-white transition-colors text-sm">
                    Yhteystiedot
                  </Link>
                </li>
                <li>
                  <Link href="/tietosuoja" className="text-green-100 hover:text-white transition-colors text-sm">
                    Tietosuojakäytäntö
                  </Link>
                </li>
                <li>
                  <Link href="/kayttöehdot" className="text-green-100 hover:text-white transition-colors text-sm">
                    Käyttöehdot
                  </Link>
                </li>
              </ul>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-white font-semibold mb-4">Yritys</h3>
              <div className="space-y-2 text-green-100 text-sm">
                <p>TerraTender Oy</p>
                <p>Mannerheimintie 123</p>
                <p>00100 Helsinki</p>
                <p>Finland</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-green-500/30 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-green-100 text-sm text-center md:text-left">
                © {new Date().getFullYear()} TerraTender Oy. Kaikki oikeudet pidätetään.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-green-100 hover:text-white transition-colors" aria-label="Facebook">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-green-100 hover:text-white transition-colors" aria-label="LinkedIn">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="text-green-100 hover:text-white transition-colors" aria-label="Twitter">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

