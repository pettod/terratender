'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { pricingTranslations } from '@/translations/pricing'
import { getLanguageFromPath, getLocalizedPath } from '@/translations/common'

export default function Pricing() {
  const pathname = usePathname()
  const language = getLanguageFromPath(pathname)
  const t = pricingTranslations[language]
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Pricing Cards Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.title}
            </h1>
            <p className="text-xl text-black font-light max-w-2xl mx-auto mb-6">
              {t.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
            {/* Buyer Pricing Card */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 flex flex-col opacity-0 animate-fade-up" style={{ animationDelay: '0s' }}>
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {t.plans.free.name}
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-gray-900">0€</span>
                </div>
                <p className="text-black font-light">
                  {t.plans.free.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {t.plans.free.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-black font-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={getLocalizedPath('/pricing', language)}
                className="block w-full bg-black hover:bg-gray-800 text-white text-center py-3 rounded-full font-semibold text-lg transition-colors duration-200 mt-auto"
              >
                {t.plans.free.button}
              </Link>
              
              <p className="text-gray-600/60 text-xs text-center mt-4">
                {t.plans.free.disclaimer}
              </p>
            </div>

            {/* Supplier/Contractor Pricing Card */}
            <div className="bg-gradient-to-br from-green-800 via-green-700 to-green-600 border-2 rounded-2xl p-8 flex flex-col relative overflow-hidden opacity-0 animate-fade-up" style={{ borderColor: '#22c55e', animationDelay: '0.2s' }}>
              {/* Suosituin Badge */}
              <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold text-sm px-4 py-2 rounded-bl-2xl rounded-tr-2xl z-20 shadow-lg">
                {t.plans.standard.badge}
              </div>
              
              {/* Bright green diagonal line from bottom left to top right */}
              <div 
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, transparent 25%, rgba(144, 238, 144, 0.3) 45%, rgba(144, 238, 144, 0.4) 50%, rgba(144, 238, 144, 0.3) 55%, transparent 75%)'
                }}
              ></div>
              
              <div className="text-center mb-8 relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {t.plans.standard.name}
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-white">200€</span>
                  <span className="text-xl text-green-100 ml-2">/vuosi</span>
                </div>
                <p className="text-white font-light">
                  {t.plans.standard.description}
                </p>
              </div>
              
              {/* Early Bird Badge */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg p-4 mb-6 text-center relative z-10 shimmer overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6L12 2z"/>
                    </svg>
                    <span className="text-white font-bold text-lg">{t.plans.standard.earlyBird.title}</span>
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6L12 2z"/>
                    </svg>
                  </div>
                  <p className="text-white font-semibold text-xl mb-2">
                    <span className="text-xl">{t.plans.standard.earlyBird.price}</span>
                  </p>
                  <p className="text-white/80 text-xs mt-2">
                    {t.plans.standard.earlyBird.valid}
                  </p>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow relative z-10">
                {t.plans.standard.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white font-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={getLocalizedPath('/pricing', language)}
                className="block w-full bg-white text-green-700 text-center py-3 rounded-full font-semibold text-lg transition-all duration-200 mt-auto relative z-10 hover:shadow-[0_0_12px_rgba(255,255,255,0.4)]"
              >
                {t.plans.standard.button}
              </Link>
              
              <p className="text-white/60 text-xs text-center mt-4 relative z-10">
                {t.plans.standard.disclaimer}
              </p>
            </div>

            {/* Premium Pricing Card */}
            <div className="bg-gradient-to-br from-purple-800 via-purple-700 to-purple-600 border-2 rounded-2xl p-8 flex flex-col relative overflow-hidden opacity-0 animate-fade-up" style={{ borderColor: '#a855f7', animationDelay: '0.4s' }}>
              {/* Bright purple diagonal line from bottom left to top right */}
              <div 
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, transparent 25%, rgba(221, 160, 221, 0.3) 45%, rgba(221, 160, 221, 0.4) 50%, rgba(221, 160, 221, 0.3) 55%, transparent 75%)'
                }}
              ></div>
              
              <div className="text-center mb-8 relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {t.plans.premium.name}
                </h2>
                <div className="mb-6">
                  <span className="text-5xl md:text-6xl font-bold text-white">5000€</span>
                  <span className="text-xl text-purple-100 ml-2">/vuosi</span>
                </div>
                <p className="text-white font-light">
                  {t.plans.premium.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow relative z-10">
                {t.plans.premium.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white font-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={getLocalizedPath('/pricing', language)}
                className="block w-full bg-white text-purple-700 text-center py-3 rounded-full font-semibold text-lg transition-all duration-200 mt-auto relative z-10 hover:shadow-[0_0_12px_rgba(255,255,255,0.4)]"
              >
                {t.plans.premium.button}
              </Link>

              <p className="text-white/50 text-xs text-center mt-4 relative z-10">
                {t.plans.premium.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
