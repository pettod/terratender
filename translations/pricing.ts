import { type Language } from './demo'

export const pricingTranslations = {
  fi: {
    title: 'Hinnasto',
    subtitle: 'TerraTender veloittaa liittymismaksun alustalla myyviltä osapuolilta',
    plans: {
      free: {
        name: 'Free',
        description: 'Liity alustaan ja aloita tarjouksien vastaanotto',
        features: [
          'Pääsy laajaan asiakasverkostoon',
          'Keskitetty myyntikanava viheralan tarpeisiin',
          'Yksi tilausjärjestelmä',
          '6%:n alustamaksu'
        ],
        button: 'Liity nyt',
        disclaimer: '*Kaikkiin tilauksiin lisätään 6%:n alustamaksu. Myyjä saa aina täyden pyytämänsä hinnan, ja veloitamme ostajalta alustamaksun suuruisen transaktiomarginaalin.'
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
          '2,5%:n alustamaksu'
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
          '0%:n alustamaksu'
        ],
        button: 'Liity nyt',
        disclaimer: '*Yhteenkään tilaukseen ei lisätä alustamaksua. Myyjä saa aina täyden pyytämänsä hinnan, ja veloitamme ostajalta suoraan myyjän pyytämän summan ilman alustamaksua.'
      }
    }
  },
  en: {
    title: 'Pricing',
    subtitle: 'TerraTender charges a membership fee from sellers on the platform',
    plans: {
      free: {
        name: 'Free',
        description: 'Join the platform and start receiving quotes',
        features: [
          'Access to a wide customer network',
          'Centralized sales channel for landscaping needs',
          'One ordering system',
          '6% platform fee'
        ],
        button: 'Join now',
        disclaimer: '*A 6% platform fee is added to all orders. The seller always receives the full requested price, and we charge the buyer a transaction margin equal to the platform fee.'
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
          '2.5% platform fee'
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
          '0% platform fee'
        ],
        button: 'Join now',
        disclaimer: '*No platform fee is added to any order. The seller always receives the full requested price, and we charge the buyer directly the seller\'s requested amount without a platform fee.'
      }
    }
  }
}

