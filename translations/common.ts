import { type Language } from './demo'

export const commonTranslations = {
  fi: {
    navbar: {
      home: 'Etusivu',
      tenders: 'Kilpailutukset',
      orders: 'Tilaukset',
      pricing: 'Hinnasto',
      faq: 'FAQ',
      requestQuote: 'Tee tarjouspyyntö',
      user: 'Demo-käyttäjä',
      settings: 'Asetukset',
      logout: 'Kirjaudu ulos'
    },
    footer: {
      description: 'Yhteydenottopalvelu maanrakennus- ja maisemointiprojekteihin. Kilpailuta projektisi kymmenien paikallisten yritysten kesken.',
      navigation: 'Navigointi',
      newTender: 'Uusi kilpailutus',
      support: 'Tuki',
      contact: 'Yhteystiedot',
      privacy: 'Tietosuojakäytäntö',
      terms: 'Käyttöehdot',
      company: 'Yritys',
      copyright: 'Kaikki oikeudet pidätetään.'
    }
  },
  en: {
    navbar: {
      home: 'Home',
      tenders: 'Tenders',
      orders: 'Orders',
      pricing: 'Pricing',
      faq: 'FAQ',
      requestQuote: 'Request for quote',
      user: 'Demo user',
      settings: 'Settings',
      logout: 'Log out'
    },
    footer: {
      description: 'Contact service for earthworks and landscaping projects. Bid your project among dozens of local companies.',
      navigation: 'Navigation',
      newTender: 'New tender',
      support: 'Support',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      company: 'Company',
      copyright: 'All rights reserved.'
    }
  }
}

export function getLanguageFromPath(pathname: string | null): Language {
  return pathname?.startsWith('/en') ? 'en' : 'fi'
}

export function getLocalizedPath(pathname: string, language: Language): string {
  if (language === 'en') {
    if (!pathname.startsWith('/en')) {
      return `/en${pathname}`
    }
    return pathname
  } else {
    return pathname.replace(/^\/en/, '') || '/demo'
  }
}

