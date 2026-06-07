// Pusula Travel — global site yapılandırması

export const site = {
  name: 'Pusula Travel',
  tagline: 'Pusulanı maceraya çevir',
  description:
    'Pusula Travel — yurt içi ve yurt dışı butik turlar. Küçük gruplar, uzman rehberler ve özenle tasarlanmış kültür, doğa, lüks ve balayı rotalarıyla unutulmaz seyahat deneyimleri.',
  url: 'https://seyahat.demo.dijifa.com',
  locale: 'tr_TR',
  email: 'merhaba@pusulatravel.com',
  phone: '+90 212 444 0 678',
  phoneHref: '+902124440678',
  whatsapp: '+90 532 000 00 00',
  address: 'Bağdat Caddesi No: 124, Kadıköy, İstanbul',
  foundedYear: 2009,
  tursab: 'TÜRSAB No: 11542 · A Grubu Seyahat Acentesi',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    pinterest: 'https://pinterest.com',
  },
};

export const nav = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Turlar', href: '/turlar' },
  { label: 'Destinasyonlar', href: '/destinasyonlar' },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'Gezi Rehberi', href: '/blog' },
  { label: 'İletişim', href: '/iletisim' },
];

export const stats = [
  { value: 48, suffix: '+', label: 'Ülke' },
  { value: 320, suffix: '+', label: 'Tur Rotası' },
  { value: 27000, suffix: '+', label: 'Mutlu Gezgin' },
  { value: 15, suffix: '', label: 'Yıllık Tecrübe' },
];
