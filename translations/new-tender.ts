import { type Language } from './demo'

export const newTenderTranslations = {
  fi: {
    title: 'Tarjouspyyntökilpailutus',
    description: 'Täytä vain alla oleva lomake ja me hoidamme puolestasi paikallisten yritysten etsimisen ja kilpailuttamisen',
    success: {
      title: 'Tarjouspyyntösi on lähetetty!',
      message: 'Tarjouspyyntösi lähetetään nyt paikallisille yrityksille tarjouksia varten. Seuraa kilpailutuksen etenemistä',
      linkText: 'täältä'
    },
    form: {
      category: 'Kategoria',
      categoryPlaceholder: 'Valitse kategoria',
      productServices: 'Pyydän tarjouksen seuraavista tuotteista tai palveluista',
      name: 'Nimi',
      email: 'Sähköpostiosoite',
      phone: 'Puhelinnumero',
      deliveryAddress: 'Toimitusosoite',
      postalCode: 'Postinumero',
      city: 'Postitoimipaikka',
      submit: 'Kilpailuta',
      required: 'Tämä kenttä on pakollinen'
    },
    categories: [
      'Piha- tai maisemasuunnittelu',
      'Tuotteiden osto',
      'Urakointi'
    ]
  },
  en: {
    title: 'Request for Quote',
    description: 'Just fill in the form below and we will handle finding and bidding local companies for you',
    success: {
      title: 'Your request for quote has been sent!',
      message: 'Your request for quote is now being sent to local companies for quotes. Follow the progress of the bidding',
      linkText: 'here'
    },
    form: {
      category: 'Category',
      categoryPlaceholder: 'Select category',
      productServices: 'I request a quote for the following products or services',
      name: 'Name',
      email: 'Email address',
      phone: 'Phone number',
      deliveryAddress: 'Delivery address',
      postalCode: 'Postal code',
      city: 'City',
      submit: 'Submit',
      required: 'This field is required'
    },
    categories: [
      'Garden or landscape design',
      'Product purchase',
      'Contracting'
    ]
  }
}

