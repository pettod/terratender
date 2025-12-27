import { type Language } from './demo'

export const pricingTranslations = {
  fi: {
    title: 'Hinnasto',
    subtitle: 'TerraTender tarjoaa erilaisia etuja alustalla myyville osapuolille',
    plans: {
      free: {
        name: 'Free',
        description: 'Liity alustaan ja vastaanota tarjouspyyntöjä',
        features: [
          'Pääsy laajaan asiakasverkostoon',
          'Keskitetty myyntikanava viheralan tarpeisiin',
          'Yksi tilausjärjestelmä'
        ],
        button: 'Liity nyt',
        disclaimer: '*Kaikkiin tilauksiin lisätään 2,5%:n alustamaksu. Myyjä saa aina täyden pyytämänsä hinnan, ja veloitamme ostajalta alustamaksun suuruisen transaktiomarginaalin.'
      },
      standard: {
        name: 'Standard',
        description: 'Standard-hinnoittelu',
        badge: 'Suosituin',
        earlyBird: {
          title: 'Early bird -tarjous',
          price: '200€ ensimmäiset 5 vuotta',
          valid: 'Tarjous voimassa 31.1.2026 asti'
        },
        features: [
          'Kaikki Free-paketin edut',
          '1000€ bonus ensimmäisestä 100000€ myynnistä'
        ],
        button: 'Liity nyt',
        disclaimer: '*Kaikkiin tilauksiin lisätään 2,5%:n alustamaksu. Myyjä saa aina täyden pyytämänsä hinnan, ja veloitamme ostajalta alustamaksun suuruisen transaktiomarginaalin.'
      },
      premium: {
        name: 'Premium',
        description: 'Premium-hinnoittelu ja etuudet',
        features: [
          'Kaikki Standard-paketin edut',
          'Tehostettu näkyvyys algoritmeissa',
          'AI-pohjainen yrityshaku',
          '1,5%:n bonus jokaisesta myynnistä'
        ],
        button: 'Liity nyt',
        disclaimer: '*Kaikkiin tilauksiin lisätään 2,5%:n alustamaksu. Myyjä saa aina täyden pyytämänsä hinnan, ja veloitamme ostajalta alustamaksun suuruisen transaktiomarginaalin.'
      }
    }
  },
  en: {
    title: 'Pricing',
    subtitle: 'TerraTender offers different benefits to sellers on the platform',
    plans: {
      free: {
        name: 'Free',
        description: 'Join the platform and receive quote requests',
        features: [
          'Access to a wide customer network',
          'Centralized sales channel for landscaping needs',
          'One ordering system'
        ],
        button: 'Join now',
        disclaimer: '*A 2.5% platform fee is added to all orders. The seller always receives the full requested price, and we charge the buyer a transaction margin equal to the platform fee.'
      },
      standard: {
        name: 'Standard',
        description: 'Standard pricing',
        badge: 'Most popular',
        earlyBird: {
          title: 'Early bird offer',
          price: '200€ for the first 5 years',
          valid: 'Offer valid until January 31st 2026'
        },
        features: [
          'All Free plan benefits',
          '€1,000 bonus on the first €100,000 in sales'
        ],
        button: 'Join now',
        disclaimer: '*A 2.5% platform fee is added to all orders. The seller always receives the full requested price, and we charge the buyer a transaction margin equal to the platform fee.'
      },
      premium: {
        name: 'Premium',
        description: 'Premium pricing and benefits',
        features: [
          'All Standard plan benefits',
          'Enhanced visibility in algorithms',
          'AI-based company search',
          '1.5% bonus for every sale'
        ],
        button: 'Join now',
        disclaimer: '*A 2.5% platform fee is added to all orders. The seller always receives the full requested price, and we charge the buyer a transaction margin equal to the platform fee.'
      }
    }
  }
}

