'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { commonTranslations, getLanguageFromPath, getLocalizedPath } from '@/translations/common'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const [activeNavWidth, setActiveNavWidth] = useState(0)
  const [activeNavLeft, setActiveNavLeft] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const navContainerRef = useRef<HTMLDivElement>(null)
  const language = getLanguageFromPath(pathname)
  const t = commonTranslations[language]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getActiveItemIndex = () => {
    if (pathname === '/demo' || pathname === '/' || pathname === '/en/demo') return 0
    if (pathname?.startsWith('/tenders') || pathname?.startsWith('/en/tenders')) return 1
    if (pathname?.startsWith('/orders') || pathname?.startsWith('/en/orders')) return 2
    if (pathname === '/pricing' || pathname === '/en/pricing') return 3
    if (pathname === '/faq' || pathname === '/en/faq') return 4
    return -1
  }

  const updateNavPosition = (index: number) => {
    if (index < 0 || !navContainerRef.current) {
      setActiveNavWidth(0)
      setActiveNavLeft(0)
      return
    }

    const navLinks = navContainerRef.current.querySelectorAll('a')
    if (navLinks[index]) {
      const link = navLinks[index] as HTMLElement
      const containerRect = navContainerRef.current.getBoundingClientRect()
      const linkRect = link.getBoundingClientRect()
      const parentRect = navContainerRef.current.parentElement?.getBoundingClientRect()
      
      if (parentRect) {
        const width = linkRect.width
        const left = linkRect.left - parentRect.left
        
        setActiveNavWidth(width)
        setActiveNavLeft(left)
      }
    }
  }

  useEffect(() => {
    const index = hoveredIndex !== null ? hoveredIndex : getActiveItemIndex()
    updateNavPosition(index)
    
    const handleResize = () => {
      const currentIndex = hoveredIndex !== null ? hoveredIndex : getActiveItemIndex()
      updateNavPosition(currentIndex)
    }
    
    window.addEventListener('resize', handleResize)
    
    // Small delay to ensure DOM is ready
    const timeout = setTimeout(() => {
      updateNavPosition(index)
    }, 100)
    
    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(timeout)
    }
  }, [pathname, hoveredIndex])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-gray-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 relative">
          {/* Logo/Title */}
          <div className="flex-shrink-0">
            <Link
              href={getLocalizedPath('/demo', language)}
              className="text-xl font-normal text-gray-900 hover:text-gray-700 transition-colors duration-200 flex items-center gap-2"
            >
              <img src="/favicon.ico" alt="TerraTender" className="w-6 h-6" />
              TerraTender
            </Link>
          </div>

          {/* Navigation Links - Centered */}
          <div 
            ref={navContainerRef}
            className="hidden md:flex space-x-8 absolute left-1/2 transform -translate-x-1/2"
          >
            <Link
              href={getLocalizedPath('/demo', language)}
              onMouseEnter={() => setHoveredIndex(0)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`font-normal text-base transition-colors duration-200 ${
                pathname === '/demo' || pathname === '/' || pathname === '/en/demo' || hoveredIndex === 0 ? 'text-green-700' : 'text-black'
              }`}
            >
              {t.navbar.home}
            </Link>
            <Link
              href={getLocalizedPath('/tenders', language)}
              onMouseEnter={() => setHoveredIndex(1)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`font-normal text-base transition-colors duration-200 ${
                pathname?.startsWith('/tenders') || pathname?.startsWith('/en/tenders') || hoveredIndex === 1 ? 'text-green-700' : 'text-black'
              }`}
            >
              {t.navbar.tenders}
            </Link>
            <Link
              href={getLocalizedPath('/orders', language)}
              onMouseEnter={() => setHoveredIndex(2)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`font-normal text-base transition-colors duration-200 ${
                pathname?.startsWith('/orders') || pathname?.startsWith('/en/orders') || hoveredIndex === 2 ? 'text-green-700' : 'text-black'
              }`}
            >
              {t.navbar.orders}
            </Link>
            <Link
              href={getLocalizedPath('/pricing', language)}
              onMouseEnter={() => setHoveredIndex(3)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`font-normal text-base transition-colors duration-200 ${
                pathname === '/pricing' || pathname === '/en/pricing' || hoveredIndex === 3 ? 'text-green-700' : 'text-black'
              }`}
            >
              {t.navbar.pricing}
            </Link>
            <Link
              href={getLocalizedPath('/faq', language)}
              onMouseEnter={() => setHoveredIndex(4)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`font-normal text-base transition-colors duration-200 ${
                pathname === '/faq' || pathname === '/en/faq' || hoveredIndex === 4 ? 'text-green-700' : 'text-black'
              }`}
            >
              {t.navbar.faq}
            </Link>
          </div>

          {/* Green border segment for active or hovered item */}
          {activeNavWidth > 0 && (hoveredIndex !== null || getActiveItemIndex() >= 0) && (
            <div 
              className="hidden md:block absolute bottom-0 h-0.5 bg-green-600 transition-all duration-300"
              style={{
                width: `${activeNavWidth}px`,
                left: `${activeNavLeft}px`
              }}
            />
          )}

          {/* Right side: New Tender button and User logged in indicator */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            <Link
              href={getLocalizedPath('/request-for-quote', language)}
              className="border border-green-600 text-green-600 bg-white hover:bg-green-50 px-6 py-2 rounded-full font-medium text-sm transition-colors duration-200"
            >
              {t.navbar.requestQuote}
            </Link>
            <div className="relative group">
              <div className="flex items-center gap-2 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors duration-200">
                <svg
                  className="w-5 h-5 text-black"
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
                <span className="text-sm font-medium text-black">{t.navbar.user}</span>
              </div>
              {/* Dropdown menu */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  <Link
                    href="#settings"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                  >
                    {t.navbar.settings}
                  </Link>
                  {/* Language Switcher */}
                  <div className="px-4 py-2 border-t border-gray-100 mt-1 pt-2">
                    <div className="flex items-center gap-2 justify-between">
                      <span className="text-xs text-gray-500 uppercase">Language</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            const newPath = pathname?.replace(/^\/en/, '') || '/demo'
                            router.push(newPath === '/' ? '/demo' : newPath)
                          }}
                          className={`px-2 py-1 rounded text-xs transition-colors duration-200 ${
                            language === 'fi' 
                              ? 'bg-green-600 text-white' 
                              : 'text-gray-600 hover:bg-gray-100'
                          }`}
                          title="Suomi"
                        >
                          🇫🇮
                        </button>
                        <button
                          onClick={() => {
                            const newPath = pathname?.replace(/^\/en/, '') || '/demo'
                            router.push(`/en${newPath === '/' ? '/demo' : newPath}`)
                          }}
                          className={`px-2 py-1 rounded text-xs transition-colors duration-200 ${
                            language === 'en' 
                              ? 'bg-green-600 text-white' 
                              : 'text-gray-600 hover:bg-gray-100'
                          }`}
                          title="English"
                        >
                          🇬🇧
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    onClick={() => {
                      // Handle logout logic here
                      console.log('Log out clicked')
                    }}
                  >
                    {t.navbar.logout}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-gray-900 transition-colors duration-200 relative w-6 h-6"
            >
              <svg
                className="h-6 w-6 overflow-visible"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                {/* Top line - rotates to form top-left to bottom-right of X */}
                <line
                  x1="4"
                  y1="8"
                  x2="20"
                  y2="8"
                  strokeLinecap="round"
                  className="transition-all duration-300"
                  style={{
                    transform: mobileMenuOpen 
                      ? 'rotate(45deg) translate(0px, 4px)' 
                      : 'rotate(0deg) translate(0px, 0px)',
                    transformOrigin: '12px 12px'
                  }}
                />
                {/* Bottom line - rotates to form bottom-left to top-right of X */}
                <line
                  x1="4"
                  y1="16"
                  x2="20"
                  y2="16"
                  strokeLinecap="round"
                  className="transition-all duration-300"
                  style={{
                    transform: mobileMenuOpen 
                      ? 'rotate(-45deg) translate(0px, -4px)' 
                      : 'rotate(0deg) translate(0px, 0px)',
                    transformOrigin: '12px 12px'
                  }}
                />
              </svg>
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
                href={getLocalizedPath('/demo', language)}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md font-normal text-base ${
                  pathname === '/demo' || pathname === '/' || pathname === '/en/demo' ? 'text-green-700' : 'text-black'
                }`}
              >
                {t.navbar.home}
              </Link>
              <Link
                href={getLocalizedPath('/tenders', language)}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md font-normal text-base ${
                  pathname?.startsWith('/tenders') || pathname?.startsWith('/en/tenders') ? 'text-green-700' : 'text-black'
                }`}
              >
                {t.navbar.tenders}
              </Link>
              <Link
                href={getLocalizedPath('/orders', language)}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md font-normal text-base ${
                  pathname?.startsWith('/orders') || pathname?.startsWith('/en/orders') ? 'text-green-700' : 'text-black'
                }`}
              >
                {t.navbar.orders}
              </Link>
              <Link
                href={getLocalizedPath('/pricing', language)}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md font-normal text-base ${
                  pathname === '/pricing' || pathname === '/en/pricing' ? 'text-green-700' : 'text-black'
                }`}
              >
                {t.navbar.pricing}
              </Link>
              <Link
                href={getLocalizedPath('/faq', language)}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md font-normal text-base ${
                  pathname === '/faq' || pathname === '/en/faq' ? 'text-green-700' : 'text-black'
                }`}
              >
                {t.navbar.faq}
              </Link>
              <div className="pt-2 border-t border-gray-200 space-y-2">
                {/* Language Switcher */}
                <div className="flex items-center justify-center gap-2 px-3 py-2">
                  <button
                    onClick={() => {
                      const newPath = pathname?.replace(/^\/en/, '') || '/demo'
                      router.push(newPath === '/' ? '/demo' : newPath)
                      setMobileMenuOpen(false)
                    }}
                    className={`px-3 py-1 rounded-full text-sm transition-colors duration-200 ${
                      language === 'fi' 
                        ? 'bg-green-600 text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    title="Suomi"
                  >
                    🇫🇮
                  </button>
                  <button
                    onClick={() => {
                      const newPath = pathname?.replace(/^\/en/, '') || '/demo'
                      router.push(`/en${newPath === '/' ? '/demo' : newPath}`)
                      setMobileMenuOpen(false)
                    }}
                    className={`px-3 py-1 rounded-full text-sm transition-colors duration-200 ${
                      language === 'en' 
                        ? 'bg-green-600 text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    title="English"
                  >
                    🇬🇧
                  </button>
                </div>
                <Link
                  href={getLocalizedPath('/request-for-quote', language)}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center border border-green-600 text-green-600 bg-white hover:bg-green-50 px-6 py-2 rounded-full font-medium text-sm transition-colors duration-200"
                >
                  {t.navbar.requestQuote}
                </Link>
              </div>
              <div className="pt-2 border-t border-gray-200">
                <div className="px-3 py-2">
                  <div className="flex items-center gap-2 mb-2">
                    <svg
                      className="w-5 h-5 text-black"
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
                    <span className="text-sm font-medium text-black">{t.navbar.user}</span>
                  </div>
                  {/* Language Switcher */}
                  <div className="flex items-center gap-2 justify-between mt-2 pt-2 border-t border-gray-100">
                    <span className="text-xs text-gray-500 uppercase">Language</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          const newPath = pathname?.replace(/^\/en/, '') || '/demo'
                          router.push(newPath === '/' ? '/demo' : newPath)
                          setMobileMenuOpen(false)
                        }}
                        className={`px-2 py-1 rounded text-xs transition-colors duration-200 ${
                          language === 'fi' 
                            ? 'bg-green-600 text-white' 
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                        title="Suomi"
                      >
                        🇫🇮
                      </button>
                      <button
                        onClick={() => {
                          const newPath = pathname?.replace(/^\/en/, '') || '/demo'
                          router.push(`/en${newPath === '/' ? '/demo' : newPath}`)
                          setMobileMenuOpen(false)
                        }}
                        className={`px-2 py-1 rounded text-xs transition-colors duration-200 ${
                          language === 'en' 
                            ? 'bg-green-600 text-white' 
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                        title="English"
                      >
                        🇬🇧
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </div>
    </nav>
  )
}

