import type { PhotoKey } from '../lib/images';

export interface Destination {
  slug: string;
  name: string;
  country: string;
  scope: 'yurt-ici' | 'yurt-disi';
  photo: PhotoKey;
  tagline: string;
  blurb: string;
  bestSeason: string;
  highlights: string[];
  /** Dekoratif rota haritası için yaklaşık konum (% sol / % üst). */
  map: { x: number; y: number };
  fromPrice: number; // kişi başı, ₺
  toursCount: number;
  featured?: boolean;
}

export const destinations: Destination[] = [
  {
    slug: 'kapadokya',
    name: 'Kapadokya',
    country: 'Türkiye',
    scope: 'yurt-ici',
    photo: 'kapadokyaBalon',
    tagline: 'Peri bacaları üzerinde gün doğumu',
    blurb:
      'Yüzlerce sıcak hava balonunun gökyüzünü boyadığı, yeraltı şehirleri ve kaya kiliseleriyle bambaşka bir dünya. Pusula ekibiyle Kapadokya’nın masalsı vadilerinde sabahın ilk ışıklarına uyanın.',
    bestSeason: 'Nisan – Haziran, Eylül – Ekim',
    highlights: ['Balon turu', 'Göreme açık hava müzesi', 'Yeraltı şehirleri', 'ATV safari'],
    map: { x: 59.7, y: 28.6 },
    fromPrice: 8900,
    toursCount: 4,
    featured: true,
  },
  {
    slug: 'istanbul',
    name: 'İstanbul',
    country: 'Türkiye',
    scope: 'yurt-ici',
    photo: 'galata',
    tagline: 'İki kıtanın buluştuğu şehir',
    blurb:
      'Bizans ve Osmanlı’nın izlerini taşıyan saraylar, çarşılar ve Boğaz’ın eşsiz silüeti. Tarih ile modern yaşamın iç içe geçtiği İstanbul’u uzman rehberlerimizle keşfedin.',
    bestSeason: 'Nisan – Haziran, Eylül – Kasım',
    highlights: ['Ayasofya & Sultanahmet', 'Boğaz turu', 'Kapalıçarşı', 'Galata & Karaköy'],
    map: { x: 58, y: 27 },
    fromPrice: 6500,
    toursCount: 5,
    featured: true,
  },
  {
    slug: 'santorini',
    name: 'Santorini',
    country: 'Yunanistan',
    scope: 'yurt-disi',
    photo: 'santorini',
    tagline: 'Ege’nin beyaz-mavi rüyası',
    blurb:
      'Kaldera manzarasına bakan beyaz badanalı evler, mavi kubbeli kiliseler ve dünyanın en romantik gün batımları. Çiftler ve balayı için ideal bir Ege incisi.',
    bestSeason: 'Mayıs – Eylül',
    highlights: ['Oia gün batımı', 'Kaldera teknesi', 'Volkanik plajlar', 'Şarap rotaları'],
    map: { x: 57, y: 29.8 },
    fromPrice: 21500,
    toursCount: 3,
    featured: true,
  },
  {
    slug: 'bali',
    name: 'Bali',
    country: 'Endonezya',
    scope: 'yurt-disi',
    photo: 'baliTapinak',
    tagline: 'Tanrılar adası',
    blurb:
      'Pirinç terasları, okyanusa sıfır tapınaklar ve tropik cangıl. Bali; huzur, spa kültürü ve sürf koylarıyla doğa ve balayı arayanlar için bir cennet köşesi.',
    bestSeason: 'Nisan – Ekim',
    highlights: ['Tanah Lot tapınağı', 'Ubud pirinç terasları', 'Nusa Penida', 'Spa & yoga'],
    map: { x: 82, y: 55 },
    fromPrice: 42900,
    toursCount: 3,
    featured: true,
  },
  {
    slug: 'paris',
    name: 'Paris',
    country: 'Fransa',
    scope: 'yurt-disi',
    photo: 'paris',
    tagline: 'Işık şehrinde sanat ve zarafet',
    blurb:
      'Eyfel Kulesi’nin gölgesinde kafeler, Louvre’un başyapıtları ve Seine boyunca romantik yürüyüşler. Kültür ve gurme tutkunları için klasik bir Avrupa başkenti.',
    bestSeason: 'Nisan – Haziran, Eylül – Ekim',
    highlights: ['Eyfel & Trocadéro', 'Louvre Müzesi', 'Montmartre', 'Seine tekne turu'],
    map: { x: 50.6, y: 22.9 },
    fromPrice: 24900,
    toursCount: 2,
    featured: true,
  },
  {
    slug: 'japonya',
    name: 'Japonya',
    country: 'Japonya',
    scope: 'yurt-disi',
    photo: 'fuji',
    tagline: 'Gelenek ile geleceğin dansı',
    blurb:
      'Tokyo’nun neon caddelerinden Kyoto’nun sessiz tapınaklarına, Fuji Dağı’nın eteklerinden kiraz çiçeklerine uzanan eşsiz bir kültür yolculuğu.',
    bestSeason: 'Mart – Mayıs, Ekim – Kasım',
    highlights: ['Tokyo Shibuya', 'Kyoto tapınakları', 'Fuji Dağı', 'Bullet train'],
    map: { x: 88.8, y: 30.2 },
    fromPrice: 64900,
    toursCount: 2,
    featured: true,
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    country: 'Birleşik Arap Emirlikleri',
    scope: 'yurt-disi',
    photo: 'dubaiBurj',
    tagline: 'Çölde yükselen lüks',
    blurb:
      'Dünyanın en gösterişli gökdelenleri, altın çarşıları ve çöl safarileri. Lüks oteller ve birinci sınıf alışveriş arayan gezginler için ihtişam dolu bir kaçamak.',
    bestSeason: 'Kasım – Mart',
    highlights: ['Burj Khalifa', 'Çöl safarisi', 'Marina & Palm', 'Altın çarşısı'],
    map: { x: 65.4, y: 36 },
    fromPrice: 33900,
    toursCount: 2,
    featured: true,
  },
  {
    slug: 'hindistan',
    name: 'Hindistan',
    country: 'Hindistan',
    scope: 'yurt-disi',
    photo: 'tajOn',
    tagline: 'Renklerin ve mabetlerin diyarı',
    blurb:
      'Aşkın anıtı Tac Mahal, Jaipur’un pembe sarayları ve baharat kokulu pazarlar. Altın Üçgen rotasıyla Hindistan’ın görkemli tarihine tanıklık edin.',
    bestSeason: 'Ekim – Mart',
    highlights: ['Tac Mahal', 'Jaipur sarayları', 'Delhi pazarları', 'Kerala backwaters'],
    map: { x: 71.7, y: 34.9 },
    fromPrice: 38900,
    toursCount: 2,
    featured: true,
  },
  {
    slug: 'tayland',
    name: 'Tayland',
    country: 'Tayland',
    scope: 'yurt-disi',
    photo: 'tayland',
    tagline: 'Turkuaz koylar ve tropik tapınaklar',
    blurb:
      'Phi Phi Adaları’nın zümrüt suları, Bangkok’un altın tapınakları ve dünyaca ünlü Tayland mutfağı. Plaj ve macerayı bir arada arayanlar için tropik bir rota.',
    bestSeason: 'Kasım – Nisan',
    highlights: ['Phi Phi adaları', 'Bangkok tapınakları', 'Long-tail tekne', 'Tayland mutfağı'],
    map: { x: 77.3, y: 45.6 },
    fromPrice: 36900,
    toursCount: 1,
  },
  {
    slug: 'misir',
    name: 'Mısır',
    country: 'Mısır',
    scope: 'yurt-disi',
    photo: 'misir',
    tagline: 'Firavunların binlerce yıllık mirası',
    blurb:
      'Giza piramitleri, Nil üzerinde yelkenli yolculukları ve antik tapınaklar. Tarih meraklıları için zamanda yolculuk niteliğinde bir keşif rotası.',
    bestSeason: 'Ekim – Nisan',
    highlights: ['Giza piramitleri', 'Nil nehri kruvaziyeri', 'Luksor tapınakları', 'Mısır Müzesi'],
    map: { x: 58.7, y: 33.3 },
    fromPrice: 31900,
    toursCount: 1,
  },
  {
    slug: 'roma',
    name: 'Roma',
    country: 'İtalya',
    scope: 'yurt-disi',
    photo: 'vatikan',
    tagline: 'Açık hava müzesi ebedi şehir',
    blurb:
      'Kolezyum, Vatikan ve her köşesinde tarih fışkıran sokaklar. İtalyan gastronomisi ve sanatıyla harmanlanan unutulmaz bir kültür molası.',
    bestSeason: 'Nisan – Haziran, Eylül – Ekim',
    highlights: ['Kolezyum', 'Vatikan & Sistine', 'Trevi Çeşmesi', 'Trastevere'],
    map: { x: 53.5, y: 26.7 },
    fromPrice: 26900,
    toursCount: 2,
  },
  {
    slug: 'atina',
    name: 'Atina',
    country: 'Yunanistan',
    scope: 'yurt-disi',
    photo: 'akropolis',
    tagline: 'Batı uygarlığının beşiği',
    blurb:
      'Akropolis ve Parthenon’un gölgesinde antik agoralar, Plaka’nın romantik sokakları ve Ege mutfağı. Felsefe ile mitolojinin doğduğu topraklara bir yolculuk.',
    bestSeason: 'Nisan – Haziran, Eylül – Ekim',
    highlights: ['Akropolis & Parthenon', 'Plaka', 'Antik Agora', 'Sunion tapınağı'],
    map: { x: 56.6, y: 28.9 },
    fromPrice: 22900,
    toursCount: 1,
  },
];

export const featuredDestinations = destinations.filter((d) => d.featured);

export function getDestination(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}
