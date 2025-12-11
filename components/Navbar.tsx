'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-gray-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 relative">
          {/* Logo/Title */}
          <div className="flex-shrink-0">
            <Link
              href="/demo"
              className="text-xl font-normal text-gray-900 hover:text-gray-700 transition-colors duration-200 flex items-center gap-2"
            >
              <span className="text-2xl">🌳</span>
              TerraTender
            </Link>
          </div>

          {/* Navigation Links - Centered */}
          <div className="hidden md:flex space-x-8 absolute left-1/2 transform -translate-x-1/2">
            <Link
              href="/demo"
              className="text-gray-700 hover:text-gray-900 font-normal text-base transition-colors duration-200 relative group"
            >
              Koti
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              href="/tenders"
              className="text-gray-700 hover:text-gray-900 font-normal text-base transition-colors duration-200 relative group"
            >
              Kilpailutukset
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              href="/orders"
              className="text-gray-700 hover:text-gray-900 font-normal text-base transition-colors duration-200 relative group"
            >
              Tilaukset
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              href="/pricing"
              className="text-gray-700 hover:text-gray-900 font-normal text-base transition-colors duration-200 relative group"
            >
              Hinnasto
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
            <Link
              href="/help"
              className="text-gray-700 hover:text-gray-900 font-normal text-base transition-colors duration-200 relative group"
            >
              Apua
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300 ease-out"></span>
            </Link>
          </div>

          {/* Right side: New Tender button and User logged in indicator */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            <Link
              href="/new-tender"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium text-sm transition-colors duration-200"
            >
              Uusi kilpailutus
            </Link>
            <div className="relative group">
              <div className="flex items-center gap-2 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors duration-200">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span className="text-sm font-medium">Demo-käyttäjä</span>
              </div>
              {/* Dropdown menu */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  <Link
                    href="#settings"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                  >
                    Asetukset
                  </Link>
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    onClick={() => {
                      // Handle logout logic here
                      console.log('Log out clicked')
                    }}
                  >
                    Kirjaudu ulos
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div 
          className={`md:hidden border-t border-gray-200 overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-1">
              <Link
                href="/demo"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-normal text-base transition-colors"
              >
                Koti
              </Link>
              <Link
                href="/tenders"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-normal text-base transition-colors"
              >
                Kilpailutukset
              </Link>
              <Link
                href="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-normal text-base transition-colors"
              >
                Tilaukset
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-normal text-base transition-colors"
              >
                Hinnasto
              </Link>
              <Link
                href="/help"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-normal text-base transition-colors"
              >
                Apua
              </Link>
              <div className="pt-2 border-t border-gray-200">
                <Link
                  href="/new-tender"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium text-sm transition-colors duration-200"
                >
                  Uusi kilpailutus
                </Link>
              </div>
              <div className="pt-2 border-t border-gray-200">
                <div className="flex items-center gap-2 px-3 py-2 text-gray-700">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span className="text-sm font-medium">Demo-käyttäjä</span>
                </div>
              </div>
            </div>
          </div>
      </div>
    </nav>
  )
}

