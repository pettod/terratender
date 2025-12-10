'use client'

import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Email submitted:', email)
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full text-center">
        {/* Logo/Title */}
        <div className="mb-12">
          <div className="text-6xl mb-4">🌳</div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            TerraTender
          </h1>
          <p className="text-xl md:text-2xl text-gray-600">
            Tilaa maisemasuunnittelija, urakoitsija tai viheralan tuotteet yhdellä klikkauksella koko Suomen alueella
          </p>
        </div>

        {/* Short Intro */}
        <div className="mb-12">
          <p className="text-lg text-gray-700 leading-relaxed">
            Liity odotuslistalle saadaksesi ilmoituksen, kun palvelu käynnistyy
          </p>
        </div>

        {/* Waiting List Form */}
        <div className="mb-16">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Sähköpostiosoite"
              required
              className="flex-1 px-6 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-gray-900 placeholder-gray-400"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold transition-colors duration-200 whitespace-nowrap"
            >
              {submitted ? 'Kiitos!' : 'Liity listalle'}
            </button>
          </form>
          {submitted && (
            <p className="mt-4 text-green-600 font-medium">
              Kiitos! Ilmoitamme sinulle, kun palvelu on käytettävissä.
            </p>
          )}
        </div>

        {/* Contact Information */}
        <div className="space-y-4 text-gray-600">
          <div className="flex items-center justify-center gap-3">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>info@terratender.fi</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+358 44 283 7983</span>
          </div>
        </div>
      </div>
    </main>
  )
}

