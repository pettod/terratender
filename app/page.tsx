import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Card from '@/components/Card'
import TextareaWithAttachment from '@/components/TextareaWithAttachment'

export default function Home() {
  const cards = [
    {
      title: 'Design & Planning',
      description:
        'Expert landscape design services tailored to your space and vision. We create beautiful, functional outdoor environments.',
      icon: '🌳',
    },
    {
      title: 'Installation',
      description:
        'Professional installation of hardscapes, softscapes, and irrigation systems. Quality craftsmanship guaranteed.',
      icon: '🏗️',
    },
    {
      title: 'Maintenance',
      description:
        'Ongoing maintenance services to keep your landscape looking pristine year-round. Regular care and attention.',
      icon: '🌿',
    },
    {
      title: 'Consultation',
      description:
        'Expert advice on plant selection, soil health, and sustainable landscaping practices. Let us guide you.',
      icon: '💡',
    },
    {
      title: 'Project Management',
      description:
        'Comprehensive project management from concept to completion. We handle every detail so you don\'t have to.',
      icon: '📋',
    },
    {
      title: 'Sustainability',
      description:
        'Eco-friendly solutions that benefit both your property and the environment. Sustainable landscaping practices.',
      icon: '♻️',
    },
  ]

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {/* Services Section */}
      <section
        id="services"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12 animate-fade-in">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {cards.map((card, index) => (
              <Card
                key={index}
                title={card.title}
                description={card.description}
                icon={card.icon}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50"
      >
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Us
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            With years of experience in landscape design and installation, we
            bring creativity, expertise, and dedication to every project. Our
            team is committed to delivering exceptional results that exceed
            expectations and transform outdoor spaces into beautiful,
            functional environments.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-6">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600 mb-8 text-center">
            Ready to start your landscaping project? Contact us today for a
            free consultation.
          </p>
          <div className="mb-6">
            <label className="block text-gray-900 font-medium mb-2">
              Pyydän tarjouksen seuraavista tuotteista tai palveluista *
            </label>
            <TextareaWithAttachment />
          </div>
          <div className="text-center">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 border border-gray-700 hover:border-gray-600">
              Contact Us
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

