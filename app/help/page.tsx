'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Help() {
  const faqItems = [
    {
      question: 'Miten luon uuden kilpailutuksen?',
      answer: 'Klikkaa "Uusi kilpailutus" -painiketta navigaatiopalkissa ja täytä lomake. Kuvaile projektisi mahdollisimman tarkasti saadaksesi parhaat tarjoukset.'
    },
    {
      question: 'Kuinka kauan kestää saada tarjouksia?',
      answer: 'Yritykset lähettävät yleensä tarjouksia 1-3 päivän kuluessa. Voit seurata kilpailutuksen etenemistä kilpailutukset-sivulta.'
    },
    {
      question: 'Voinko peruuttaa kilpailutuksen?',
      answer: 'Kyllä, voit peruuttaa kilpailutuksesi milloin tahansa kilpailutukset-sivulta.'
    },
    {
      question: 'Miten valitsen parhaan tarjouksen?',
      answer: 'Vertaa saamiasi tarjouksia hinnan, aikataulun ja laadun perusteella. Voit myös ottaa yhteyttä yrityksiin suoraan kysyäksesi lisätietoja.'
    }
  ]

  return (
    <main className="min-h-screen bg-green-50/30">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Apua
          </h1>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Tässä vastauksia yleisimpiin kysymyksiin.
          </p>

          <div className="space-y-6 mb-12">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  {item.question}
                </h2>
                <p className="text-gray-600">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Tarvitsetko lisää apua?
            </h2>
            <p className="text-gray-600 mb-6">
              Ota meihin yhteyttä, autamme mielellämme.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:info@terratender.fi"
                className="block text-green-600 hover:text-green-700 font-medium"
              >
                info@terratender.fi
              </a>
              <a
                href="tel:+358501234567"
                className="block text-green-600 hover:text-green-700 font-medium"
              >
                +358 50 123 4567
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

