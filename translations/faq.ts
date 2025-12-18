import { type Language } from './demo'

export const faqTranslations = {
  fi: {
    title: 'FAQ',
    subtitle: 'Tässä vastauksia yleisimpiin kysymyksiin',
    items: [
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
    ],
    needHelp: {
      title: 'Tarvitsetko lisää apua?',
      description: 'Ota meihin yhteyttä, autamme mielellämme.'
    }
  },
  en: {
    title: 'FAQ',
    subtitle: 'Here are answers to the most common questions',
    items: [
      {
        question: 'Can other companies see other companies\' quotes?',
        answer: 'Absolutely not. All quotes are confidential, and the bidding is conducted completely anonymously. The buyer also sees the bidding companies only after order confirmation.'
      },
      {
        question: 'How long does it take to receive quotes?',
        answer: 'Companies usually send quotes within 1-3 days. You can follow the progress of the bidding on the tenders page.'
      },
      {
        question: 'Am I committed to buying after making a request for quote?',
        answer: 'No. The request for quote is binding only when you make an order confirmation.'
      }
    ],
    needHelp: {
      title: 'Need more help?',
      description: 'Contact us, we\'re happy to help.'
    }
  }
}

