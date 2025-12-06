import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TextareaWithAttachment from '@/components/TextareaWithAttachment'

export default function Home() {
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
            <TextareaWithAttachment />
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Nimi *
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 focus:border-green-500 focus:outline-none transition-all duration-300 text-gray-900"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Sähköpostiosoite *
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 focus:border-green-500 focus:outline-none transition-all duration-300 text-gray-900"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Puhelinnumero *
            </label>
            <input
              type="tel"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 focus:border-green-500 focus:outline-none transition-all duration-300 text-gray-900"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Toimitusosoite *
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 focus:border-green-500 focus:outline-none transition-all duration-300 text-gray-900"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Postinumero *
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 focus:border-green-500 focus:outline-none transition-all duration-300 text-gray-900"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Postitoimipaikka *
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 focus:border-green-500 focus:outline-none transition-all duration-300 text-gray-900"
            />
          </div>

          <div className="text-center">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 border border-gray-700 hover:border-gray-600">
              Kilpailuta
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Landscape. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}

