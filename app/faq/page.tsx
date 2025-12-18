'use client'

import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { faqTranslations } from '@/translations/faq'
import { getLanguageFromPath } from '@/translations/common'

export default function Help() {
  const pathname = usePathname()
  const language = getLanguageFromPath(pathname)
  const t = faqTranslations[language]

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            {t.title}
          </h1>
          <p className="text-xl text-black font-light text-center mx-auto mb-12">
            {t.subtitle}
          </p>

          <div className="bg-white rounded-2xl mb-12">
            {t.items.map((item, index) => (
              <div key={index}>
                <div className="p-6 md:p-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    {item.question}
                  </h2>
                  <p className="text-black font-light">
                    {item.answer}
                  </p>
                </div>
                {index !== t.items.length - 1 && (
                  <div className="flex justify-center">
                    <div className="w-1/2 border-b border-green-600"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              {t.needHelp.title}
            </h2>
            <p className="text-black font-light mb-6">
              {t.needHelp.description}
            </p>
            <div className="space-y-3">
              <a
                href="mailto:info@terratender.fi"
                className="block text-green-600 hover:text-green-700 font-medium"
              >
                info@terratender.fi
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

