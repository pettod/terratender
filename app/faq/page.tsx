'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Help() {
  const faqItems = [
    {
      question: 'Saavatko muut yritykset nähdä toisten yritysten tarjoukset?',
      answer: 'Eivät missään tapauksessa. Kaikki tarjoukset ovat luottamuksellisia, ja kilpailutus toteutetaan täysin anonyymisti. Myös tilaaja näkee tarjoavat yritykset vasta tilausvahvistuksen jälkeen.'
    },
    {
      question: 'Kuinka kauan kestää saada tarjouksia?',
      answer: 'Yritykset lähettävät yleensä tarjouksia 1-3 päivän kuluessa. Voit seurata kilpailutuksen etenemistä kilpailutukset-sivulta.'
    },
    {
      question: 'Olenko sitoutunut ostamaan tarjouspyynnön tehtyäni?',
      answer: 'Et. Tarjouspyyntö on sitova vasta, kun teet tilausvahvistuksen.'
    }
  ]

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            FAQ
          </h1>
          <p className="text-xl text-black font-light text-center mx-auto mb-12">
            Tässä vastauksia yleisimpiin kysymyksiin
          </p>

          <div className="bg-white rounded-2xl border border-gray-200 mb-12">
            {faqItems.map((item, index) => (
              <div key={index}>
                <div className="p-6 md:p-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    {item.question}
                  </h2>
                  <p className="text-black font-light">
                    {item.answer}
                  </p>
                </div>
                {index !== faqItems.length - 1 && (
                  <div className="flex justify-center">
                    <div className="w-1/2 border-b border-gray-200"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Tarvitsetko lisää apua?
            </h2>
            <p className="text-black font-light mb-6">
              Ota meihin yhteyttä, autamme mielellämme.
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

