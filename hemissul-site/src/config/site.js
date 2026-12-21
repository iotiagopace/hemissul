function formatTime(time) {
  const [hour, minutes] = time.split(':')
  return `${Number(hour)}h${minutes === '00' ? '' : minutes}`
}

function timeRange(opens, closes) {
  return { opens, closes, label: `${formatTime(opens)} às ${formatTime(closes)}` }
}

export const SITE = {
  name: 'Hemissul',
  legalName: 'Hemissul - Associação de Proteção Patrimonial Mutualista',
  cnpj: '35.224.050/0001-37',
  siteUrl: 'https://www.hemissul.com.br',
  email: 'contato@hemissul.com.br',
  address: 'Av. Mário Homem de Melo, 3999, Buritis, Boa Vista/RR, CEP 69309-198',
  hours: {
    weekday: timeRange('08:00', '18:24'),
    saturday: timeRange('08:00', '17:24'),
    claims: timeRange('08:00', '18:24'),
  },
  units: [
    {
      name: 'Boa Vista · Sede',
      city: 'Boa Vista/RR',
      address: 'Av. Mário Homem de Melo, 3999, Buritis',
      cep: '69309-198',
      mapsQuery: 'Av.+Mário+Homem+de+Melo,+3999,+Boa+Vista,+RR',
    },
    {
      name: 'Manaus',
      city: 'Manaus/AM',
      address: 'Av. Tefé, 466, Cachoeirinha',
      cep: '',
      mapsQuery: 'Av.+Tef%C3%A9,+466,+Cachoeirinha,+Manaus,+AM',
    },
  ],
  phone: {
    assistance: '0800 940 2163',
    assistanceHref: 'tel:08009402163',
    commercial: '(95) 4020-1719',
    commercialHref: 'tel:+559540201719',
    quote: '(95) 99138-1037',
    quoteHref: 'https://wa.me/5595991381037',
    response: '(95) 99157-4355',
    responseHref: 'https://wa.me/5595991574355',
  },
  links: {
    quote: 'https://cotacao.me/B5G8N1Qk',
    associateLogin: 'https://boreal.hinova.com.br/sga/area/4.1/login.action.php',
    forgotPassword:
      'https://boreal.hinova.com.br/sga/area/4.1/lembrarSenha.php?chave=7e2271d12f2a0ed76830d82c8c8a62cc353063437b340a9646e45c84ac98aa039be4e2002b91aa35598ab79e9e84eb81aa77e8f08e3ca9cbe18f0f9e48369693',
    instagram: 'https://www.instagram.com/hemissulprotecaoveicular/',
    facebook: 'https://www.facebook.com/Hemissul',
    youtube: 'https://www.youtube.com/@HemissulProtecaoVeicular',
    linkedin:
      'https://www.linkedin.com/in/hemissul-prote%C3%A7%C3%A3o-veicular-3349ba292/',
  },
  metrics: {
    protectedVehicles: '13 mil+',
    repairsInvested: 'R$ 15 milhões',
  },
  analytics: {
    // Só registro. O container é carregado pelo snippet no <head> do
    // index.html, que não lê este arquivo — se trocar o container, troque lá.
    gtmId: 'GTM-NGFZ298',
  },
  campaign: {
    enabled: true,
    eyebrow: 'Condição especial de junho',
    title: 'Proteja sua caminhonete e ganhe 1 ano de rastreamento.',
    note: 'Válido até 30 de junho de 2026, conforme condições comerciais.',
    endsAt: '2026-07-01T03:00:00.000Z',
  },
}

export const HINOVA_LOGIN_KEY =
  '14eb011d46d521102b7860d7f35fb1066718d85ad4a7cf93d24c02632a37ce37491322824062bcd637a8502a9442c126a5013714a09b17f5c17306f641673c0f'

export const CONSENT_KEY = 'hemissul-cookie-consent'
