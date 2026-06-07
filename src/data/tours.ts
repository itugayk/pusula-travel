import type { PhotoKey } from '../lib/images';
import type { CategoryId } from './categories';

export interface ItineraryDay {
  day: number;
  title: string;
  desc: string;
  meals?: string; // ör. "Kahvaltı, Akşam yemeği"
}

export interface Tour {
  slug: string;
  title: string;
  subtitle: string;
  destinationSlug: string;
  country: string;
  scope: 'yurt-ici' | 'yurt-disi';
  categories: CategoryId[];
  photo: PhotoKey;
  gallery: PhotoKey[];
  days: number;
  nights: number;
  groupSize: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  route: string[];
  summary: string;
  description: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  departures: string[]; // ISO tarihler
  featured?: boolean;
  badge?: string;
}

const STANDART_DAHIL = [
  'Gidiş-dönüş ekonomi sınıf uçak bileti',
  'Belirtilen kategoride otel konaklaması',
  'Program kapsamındaki tüm transferler',
  'Profesyonel Türkçe rehberlik hizmeti',
  'Belirtilen kahvaltı ve akşam yemekleri',
  'Tüm müze ve ören yeri giriş ücretleri',
];

const STANDART_HARIC = [
  'Yurt dışı çıkış harcı ve vize ücretleri',
  'Öğle yemekleri ve kişisel harcamalar',
  'Seyahat sağlık sigortası (talep üzerine)',
  'Programda “opsiyonel” belirtilen turlar',
  'Rehber ve şoför bahşişleri',
];

export const tours: Tour[] = [
  {
    slug: 'kapadokya-masali',
    title: 'Kapadokya Masalı',
    subtitle: 'Peri bacaları ve balonlarla 3 günlük kaçamak',
    destinationSlug: 'kapadokya',
    country: 'Türkiye',
    scope: 'yurt-ici',
    categories: ['doga', 'kultur'],
    photo: 'kapadokyaBalon',
    gallery: ['kapadokyaBalon', 'kapadokyaCift', 'colYolu', 'gezgin'],
    days: 3,
    nights: 2,
    groupSize: '4 – 14 kişi',
    price: 8900,
    oldPrice: 10500,
    rating: 4.9,
    reviewCount: 248,
    route: ['Nevşehir', 'Göreme', 'Uçhisar', 'Avanos'],
    summary:
      'Sıcak hava balonları, yeraltı şehirleri ve kaya kiliseleriyle Kapadokya’nın masalsı atmosferinde 3 gün.',
    description:
      'Doğanın milyonlarca yılda şekillendirdiği peri bacaları, sabahın ilk ışıklarında gökyüzünü dolduran rengârenk balonlar ve binlerce yıllık yeraltı şehirleri… Pusula Travel ile Kapadokya’yı hem havadan hem de vadilerin içinden, küçük grubumuzla huzur içinde keşfedeceksiniz.',
    highlights: [
      'Gün doğumunda sıcak hava balonu turu (opsiyonel)',
      'Göreme Açık Hava Müzesi ve kaya kiliseleri',
      'Derinkuyu yeraltı şehri',
      'Uçhisar Kalesi’nden panoramik manzara',
      'Avanos’ta geleneksel çömlek atölyesi',
    ],
    itinerary: [
      {
        day: 1,
        title: 'İstanbul – Nevşehir – Göreme',
        desc: 'Sabah uçuşuyla Nevşehir’e varış ve otele yerleşme. Öğleden sonra Güvercinlik Vadisi ve Uçhisar Kalesi’nde gün batımı. Akşam yemeği ve serbest zaman.',
        meals: 'Akşam yemeği',
      },
      {
        day: 2,
        title: 'Balonlar & Göreme & Yeraltı Şehri',
        desc: 'Dileyenler için gün doğumunda balon turu. Kahvaltının ardından Göreme Açık Hava Müzesi, Derinkuyu yeraltı şehri ve Avanos çömlek atölyeleri. Kızılçukur Vadisi’nde gün batımı.',
        meals: 'Kahvaltı, Akşam yemeği',
      },
      {
        day: 3,
        title: 'Paşabağ – Dönüş',
        desc: 'Paşabağ (Rahipler Vadisi) ve Devrent hayal vadisi gezisi. Yerel pazarda serbest zaman, ardından havalimanına transfer ve İstanbul’a dönüş.',
        meals: 'Kahvaltı',
      },
    ],
    included: [
      'Gidiş-dönüş ekonomi uçak bileti',
      '2 gece 4* otelde konaklama',
      'Açık büfe kahvaltı ve 2 akşam yemeği',
      'Tüm çevre gezileri ve transferler',
      'Profesyonel rehberlik',
      'Müze giriş ücretleri',
    ],
    excluded: [
      'Sıcak hava balonu turu (opsiyonel, ~250€)',
      'Öğle yemekleri',
      'Kişisel harcamalar',
      'Bahşişler',
    ],
    departures: ['2026-07-04', '2026-08-15', '2026-09-12', '2026-10-10'],
    featured: true,
    badge: 'Çok Satan',
  },

  {
    slug: 'ege-incisi-santorini-mykonos',
    title: 'Ege’nin İncisi: Santorini & Mykonos',
    subtitle: 'Beyaz-mavi adalarda 6 günlük romantik kaçış',
    destinationSlug: 'santorini',
    country: 'Yunanistan',
    scope: 'yurt-disi',
    categories: ['balayi', 'kultur'],
    photo: 'santorini',
    gallery: ['santorini', 'mykonos', 'akropolis', 'siluet'],
    days: 6,
    nights: 5,
    groupSize: '2 – 16 kişi',
    price: 27500,
    oldPrice: 31000,
    rating: 4.8,
    reviewCount: 176,
    route: ['Atina', 'Santorini', 'Mykonos'],
    summary:
      'Oia’nın efsane gün batımı, kaldera teknesi ve Mykonos’un cıvıl cıvıl sokaklarıyla balayına yakışan bir Ege rotası.',
    description:
      'Ege’nin en romantik iki adasını tek rotada birleştiren bu seyahatte; Santorini’nin kaldera manzaralı beyaz evleri ve dünyaca ünlü Oia gün batımının ardından Mykonos’un rüzgâr değirmenleri ve canlı sokaklarını keşfedeceksiniz. Çiftler ve balayı çiftleri için özel olarak tasarlandı.',
    highlights: [
      'Oia’da dünyanın en güzel gün batımı',
      'Kaldera’da özel tekne turu & sıcak su kaynakları',
      'Mykonos rüzgâr değirmenleri ve Küçük Venedik',
      'Atina Akropolis turu',
      'Geleneksel taverna deneyimleri',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Atina', desc: 'Atina’ya varış, otele yerleşme ve Plaka bölgesinde akşam yürüyüşü.', meals: 'Akşam yemeği' },
      { day: 2, title: 'Atina – Santorini', desc: 'Sabah Akropolis ve Parthenon turu. Öğleden sonra uçuşla Santorini’ye geçiş ve Fira’da serbest zaman.', meals: 'Kahvaltı' },
      { day: 3, title: 'Santorini – Kaldera & Oia', desc: 'Kaldera’da tekne turu, volkanik adalar ve sıcak su kaynakları. Akşam Oia’da efsanevi gün batımı.', meals: 'Kahvaltı' },
      { day: 4, title: 'Santorini – Mykonos', desc: 'Şarap rotası ve serbest zaman. Öğleden sonra feribotla Mykonos’a geçiş.', meals: 'Kahvaltı' },
      { day: 5, title: 'Mykonos keşfi', desc: 'Küçük Venedik, rüzgâr değirmenleri ve Paraportiani Kilisesi. Plaj kulüplerinde serbest zaman.', meals: 'Kahvaltı' },
      { day: 6, title: 'Mykonos – İstanbul', desc: 'Serbest zaman ve havalimanına transfer, dönüş uçuşu.', meals: 'Kahvaltı' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-06-21', '2026-07-19', '2026-08-16', '2026-09-13'],
    featured: true,
    badge: 'Balayı Favorisi',
  },

  {
    slug: 'buyulu-bali',
    title: 'Büyülü Bali',
    subtitle: 'Tapınaklar, pirinç terasları ve tropik koylar',
    destinationSlug: 'bali',
    country: 'Endonezya',
    scope: 'yurt-disi',
    categories: ['doga', 'balayi'],
    photo: 'baliTapinak',
    gallery: ['baliTapinak', 'baliKoy', 'tayland', 'gezgin'],
    days: 7,
    nights: 5,
    groupSize: '2 – 14 kişi',
    price: 42900,
    rating: 4.9,
    reviewCount: 132,
    route: ['Ubud', 'Kintamani', 'Nusa Penida', 'Seminyak'],
    summary:
      'Ubud’un pirinç terasları, Tanah Lot’ta gün batımı ve Nusa Penida’nın turkuaz koylarıyla tropik bir cennet.',
    description:
      'Tanrılar adası Bali, doğa ve huzur arayan gezginler için eşsiz bir rota. Ubud’un yemyeşil pirinç teraslarından okyanusa sıfır tapınaklara, Nusa Penida’nın saklı koylarından spa kültürüne uzanan bu seyahat; doğaseverler ve balayı çiftleri için tasarlandı.',
    highlights: [
      'Tanah Lot tapınağında gün batımı',
      'Tegalalang pirinç terasları & salıncak',
      'Nusa Penida adası ve Kelingking plajı',
      'Ubud maymun ormanı ve sanat köyleri',
      'Geleneksel Bali spa deneyimi',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Bali (uçuş)', desc: 'Aktarmalı uzun uçuşla yola çıkış.', meals: '—' },
      { day: 2, title: 'Bali varış – Ubud', desc: 'Varış ve Ubud’a transfer. Otele yerleşme ve hoş geldin akşam yemeği.', meals: 'Akşam yemeği' },
      { day: 3, title: 'Ubud kültür turu', desc: 'Tegalalang pirinç terasları, maymun ormanı, sanat köyleri ve Tirta Empul tapınağı.', meals: 'Kahvaltı' },
      { day: 4, title: 'Kintamani & Batur', desc: 'Batur volkanı manzarası, kahve plantasyonu ve kaplıcalar. Akşam Tanah Lot’ta gün batımı.', meals: 'Kahvaltı, Akşam yemeği' },
      { day: 5, title: 'Nusa Penida adası', desc: 'Tekneyle Nusa Penida’ya geçiş; Kelingking, Broken Beach ve Angel’s Billabong.', meals: 'Kahvaltı' },
      { day: 6, title: 'Seminyak & spa', desc: 'Serbest plaj günü, geleneksel Bali masajı ve gün batımı sahil kulübü.', meals: 'Kahvaltı' },
      { day: 7, title: 'Dönüş', desc: 'Havalimanına transfer ve İstanbul’a dönüş uçuşu.', meals: 'Kahvaltı' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-07-05', '2026-08-02', '2026-09-06', '2026-10-11'],
    featured: true,
  },

  {
    slug: 'klasik-italya-roma-amalfi',
    title: 'Klasik İtalya: Roma & Amalfi',
    subtitle: 'Ebedi şehir ve kıyının zarafeti',
    destinationSlug: 'roma',
    country: 'İtalya',
    scope: 'yurt-disi',
    categories: ['kultur', 'luks'],
    photo: 'amalfi',
    gallery: ['amalfi', 'vatikan', 'akropolis', 'siluet'],
    days: 8,
    nights: 7,
    groupSize: '2 – 18 kişi',
    price: 38900,
    rating: 4.8,
    reviewCount: 154,
    route: ['Roma', 'Vatikan', 'Napoli', 'Amalfi', 'Pompei'],
    summary:
      'Kolezyum’dan Vatikan’a, Amalfi’nin renkli kasabalarından Pompei’ye uzanan zengin bir İtalya klasiği.',
    description:
      'İtalya’nın kültürel hazinelerini ve Akdeniz’in en zarif kıyısını birleştiren bu rota; tarih, sanat ve gurme tutkunları için ideal. Roma’nın görkemli antik yapılarından Amalfi kıyısının nefes kesen manzaralarına uzanan unutulmaz bir yolculuk.',
    highlights: [
      'Kolezyum & Roma Forumu rehberli turu',
      'Vatikan Müzeleri ve Sistine Şapeli',
      'Amalfi kıyısı panoramik gezisi',
      'Pompei antik kenti',
      'Otantik İtalyan gastronomi deneyimleri',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Roma', desc: 'Roma’ya varış ve otele yerleşme. Akşam Trastevere’de yürüyüş.', meals: 'Akşam yemeği' },
      { day: 2, title: 'Antik Roma', desc: 'Kolezyum, Roma Forumu ve Palatine Tepesi rehberli turu. Akşam serbest.', meals: 'Kahvaltı' },
      { day: 3, title: 'Vatikan', desc: 'Vatikan Müzeleri, Sistine Şapeli ve Aziz Petrus Bazilikası. Öğleden sonra Trevi & İspanyol Merdivenleri.', meals: 'Kahvaltı' },
      { day: 4, title: 'Roma – Napoli', desc: 'Hızlı trenle Napoli’ye geçiş, şehir turu ve sahilde akşam yemeği.', meals: 'Kahvaltı, Akşam yemeği' },
      { day: 5, title: 'Pompei & Amalfi', desc: 'Pompei antik kenti gezisi, ardından Amalfi kıyısına transfer.', meals: 'Kahvaltı' },
      { day: 6, title: 'Amalfi kıyısı', desc: 'Positano ve Ravello’nun renkli kasabalarında panoramik gezi.', meals: 'Kahvaltı' },
      { day: 7, title: 'Serbest gün', desc: 'Tekne turu (opsiyonel) veya kıyı kasabalarında serbest keşif.', meals: 'Kahvaltı' },
      { day: 8, title: 'Dönüş', desc: 'Napoli havalimanına transfer ve İstanbul’a dönüş.', meals: 'Kahvaltı' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-06-28', '2026-08-09', '2026-09-20', '2026-10-18'],
    featured: true,
    badge: 'Editör Seçimi',
  },

  {
    slug: 'paris-isik-sehri',
    title: 'Paris: Işık Şehri',
    subtitle: 'Sanat, romantizm ve gurme bir hafta sonu+',
    destinationSlug: 'paris',
    country: 'Fransa',
    scope: 'yurt-disi',
    categories: ['kultur'],
    photo: 'paris',
    gallery: ['paris', 'siluet', 'flatlay', 'gezgin'],
    days: 4,
    nights: 3,
    groupSize: '2 – 20 kişi',
    price: 24900,
    rating: 4.7,
    reviewCount: 98,
    route: ['Paris', 'Versailles'],
    summary:
      'Eyfel Kulesi, Louvre ve Montmartre ile klasik bir Paris rotası; Seine tekne turu dâhil.',
    description:
      'Dünyanın en romantik şehri Paris’i 4 günde keşfedin. Eyfel Kulesi’nin gölgesinde kahve molaları, Louvre’un başyapıtları, Montmartre’ın sanatçı sokakları ve Seine üzerinde tekne turu ile dolu dolu bir kültür rotası.',
    highlights: [
      'Eyfel Kulesi & Trocadéro',
      'Louvre Müzesi rehberli turu',
      'Seine nehri tekne turu',
      'Montmartre & Sacré-Cœur',
      'Versailles Sarayı (opsiyonel)',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Paris', desc: 'Paris’e varış, otele yerleşme ve Champs-Élysées’de akşam yürüyüşü.', meals: 'Akşam yemeği' },
      { day: 2, title: 'Klasik Paris', desc: 'Eyfel Kulesi, Trocadéro ve Seine tekne turu. Öğleden sonra Louvre Müzesi.', meals: 'Kahvaltı' },
      { day: 3, title: 'Montmartre & serbest zaman', desc: 'Montmartre, Sacré-Cœur ve sanatçılar meydanı. Öğleden sonra alışveriş veya Versailles (opsiyonel).', meals: 'Kahvaltı' },
      { day: 4, title: 'Dönüş', desc: 'Serbest zaman ve havalimanına transfer.', meals: 'Kahvaltı' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-06-19', '2026-07-17', '2026-09-04', '2026-10-23'],
  },

  {
    slug: 'japonya-kesfi',
    title: 'Japonya Keşfi',
    subtitle: 'Tokyo, Kyoto ve Fuji ile 9 günlük büyük tur',
    destinationSlug: 'japonya',
    country: 'Japonya',
    scope: 'yurt-disi',
    categories: ['kultur'],
    photo: 'fuji',
    gallery: ['fuji', 'kyoto', 'tokyo', 'gezgin'],
    days: 9,
    nights: 7,
    groupSize: '6 – 20 kişi',
    price: 64900,
    rating: 4.9,
    reviewCount: 87,
    route: ['Tokyo', 'Hakone', 'Fuji', 'Kyoto', 'Nara'],
    summary:
      'Tokyo’nun modern ışıltısından Kyoto’nun zen tapınaklarına; bullet train ve Fuji Dağı dâhil eksiksiz bir Japonya turu.',
    description:
      'Gelenek ile geleceğin iç içe geçtiği Japonya’yı baştan sona keşfedin. Tokyo’nun neon caddeleri, Hakone’nin kaplıcaları, Fuji Dağı’nın görkemi ve Kyoto’nun yüzlerce yıllık tapınakları; hepsi tek bir kusursuz rotada.',
    highlights: [
      'Tokyo Shibuya & Asakusa',
      'Fuji Dağı ve Hakone bölgesi',
      'Shinkansen (bullet train) deneyimi',
      'Kyoto’nun altın tapınakları & geyşa mahallesi',
      'Nara geyikli park',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Tokyo', desc: 'Tokyo’ya uçuş.', meals: '—' },
      { day: 2, title: 'Tokyo varış', desc: 'Varış, otele yerleşme ve Shinjuku’da serbest zaman.', meals: '—' },
      { day: 3, title: 'Tokyo turu', desc: 'Asakusa Senso-ji tapınağı, Shibuya kavşağı, Meiji tapınağı ve Ginza.', meals: 'Kahvaltı' },
      { day: 4, title: 'Hakone & Fuji', desc: 'Hakone bölgesi, Ashi Gölü tekne turu ve Fuji Dağı manzarası.', meals: 'Kahvaltı, Akşam yemeği' },
      { day: 5, title: 'Tokyo – Kyoto', desc: 'Shinkansen ile Kyoto’ya geçiş. Fushimi Inari kızıl torii kapıları.', meals: 'Kahvaltı' },
      { day: 6, title: 'Kyoto tapınakları', desc: 'Kinkaku-ji (Altın Köşk), Arashiyama bambu ormanı ve Gion geyşa mahallesi.', meals: 'Kahvaltı' },
      { day: 7, title: 'Nara gezisi', desc: 'Nara geyikli park ve Todai-ji tapınağı. Akşam Kyoto’da serbest.', meals: 'Kahvaltı' },
      { day: 8, title: 'Kyoto – Tokyo – dönüş', desc: 'Serbest zaman, ardından havalimanına transfer.', meals: 'Kahvaltı' },
      { day: 9, title: 'İstanbul varış', desc: 'Yurda varış.', meals: '—' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-09-27', '2026-10-25', '2026-11-08', '2027-03-28'],
    featured: true,
  },

  {
    slug: 'dubai-luks-kacamak',
    title: 'Dubai Lüks Kaçamak',
    subtitle: 'Gökdelenler, çöl safarisi ve 5 yıldız konfor',
    destinationSlug: 'dubai',
    country: 'Birleşik Arap Emirlikleri',
    scope: 'yurt-disi',
    categories: ['luks'],
    photo: 'dubaiBurj',
    gallery: ['dubaiBurj', 'dubaiMarina', 'colYolu', 'siluet'],
    days: 5,
    nights: 4,
    groupSize: '2 – 16 kişi',
    price: 33900,
    rating: 4.8,
    reviewCount: 121,
    route: ['Dubai', 'Abu Dhabi'],
    summary:
      'Burj Khalifa, çöl safarisi ve Marina manzaraları ile ihtişam dolu bir lüks kaçamak.',
    description:
      'Dünyanın en gösterişli şehirlerinden Dubai’de 5 yıldızlı konfor sizi bekliyor. Burj Khalifa’nın zirvesinden çöl safarisine, Marina’nın ışıltısından Abu Dhabi’nin görkemli camisine uzanan lüks bir deneyim.',
    highlights: [
      'Burj Khalifa 124. kat seyir terası',
      'Çöl safarisi & çadırda akşam yemeği',
      'Dubai Marina ve Palm Jumeirah',
      'Abu Dhabi Şeyh Zayed Camii',
      'Dubai Mall & altın çarşısı',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Dubai', desc: 'Dubai’ye varış ve lüks otele yerleşme. Marina’da akşam yürüyüşü.', meals: 'Akşam yemeği' },
      { day: 2, title: 'Modern Dubai', desc: 'Burj Khalifa, Dubai Mall ve fıskiye gösterisi. Palm Jumeirah turu.', meals: 'Kahvaltı' },
      { day: 3, title: 'Çöl safarisi', desc: 'Klasik Dubai, altın çarşısı ve baharat pazarı. Akşam çöl safarisi ve çadırda yemek.', meals: 'Kahvaltı, Akşam yemeği' },
      { day: 4, title: 'Abu Dhabi', desc: 'Şeyh Zayed Camii, Emirates Palace ve Louvre Abu Dhabi.', meals: 'Kahvaltı' },
      { day: 5, title: 'Dönüş', desc: 'Serbest alışveriş ve havalimanına transfer.', meals: 'Kahvaltı' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-10-16', '2026-11-13', '2026-12-18', '2027-01-22'],
    featured: true,
  },

  {
    slug: 'misir-nil-efsanesi',
    title: 'Mısır & Nil Efsanesi',
    subtitle: 'Piramitler ve Nil üzerinde 8 gün',
    destinationSlug: 'misir',
    country: 'Mısır',
    scope: 'yurt-disi',
    categories: ['kultur'],
    photo: 'misir',
    gallery: ['misir', 'siluet', 'flatlay', 'gezgin'],
    days: 8,
    nights: 7,
    groupSize: '6 – 24 kişi',
    price: 31900,
    rating: 4.7,
    reviewCount: 109,
    route: ['Kahire', 'Luksor', 'Edfu', 'Kom Ombo', 'Asuan'],
    summary:
      'Giza piramitleri, Mısır Müzesi ve 4 gece Nil kruvaziyeri ile firavunların izinde unutulmaz bir keşif.',
    description:
      'Binlerce yıllık medeniyetin sırlarını taşıyan Mısır’da, Giza piramitlerinden Luksor tapınaklarına, Nil üzerinde yelken açan kruvaziyerden Asuan’a uzanan görkemli bir tarih yolculuğu.',
    highlights: [
      'Giza piramitleri ve Sfenks',
      'Mısır Müzesi ve firavun hazineleri',
      'Karnak & Luksor tapınakları',
      '4 gece lüks Nil kruvaziyeri',
      'Kralların Vadisi',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Kahire', desc: 'Kahire’ye varış ve otele yerleşme.', meals: 'Akşam yemeği' },
      { day: 2, title: 'Giza & Mısır Müzesi', desc: 'Giza piramitleri, Sfenks ve Mısır Müzesi turu.', meals: 'Kahvaltı' },
      { day: 3, title: 'Kahire – Luksor', desc: 'Uçuşla Luksor’a geçiş ve kruvaziyere yerleşme. Karnak ve Luksor tapınakları.', meals: 'Tam pansiyon' },
      { day: 4, title: 'Kralların Vadisi', desc: 'Batı Yakası, Kralların Vadisi ve Hatşepsut tapınağı. Nil üzerinde seyir.', meals: 'Tam pansiyon' },
      { day: 5, title: 'Edfu & Kom Ombo', desc: 'Edfu Horus tapınağı ve Kom Ombo gezisi.', meals: 'Tam pansiyon' },
      { day: 6, title: 'Asuan', desc: 'Asuan Barajı, Philae tapınağı ve felucca yelken turu.', meals: 'Tam pansiyon' },
      { day: 7, title: 'Asuan – Kahire', desc: 'Uçuşla Kahire’ye dönüş ve Han El-Halili çarşısı.', meals: 'Kahvaltı' },
      { day: 8, title: 'Dönüş', desc: 'Havalimanına transfer ve İstanbul’a dönüş.', meals: 'Kahvaltı' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-10-09', '2026-11-06', '2026-12-04', '2027-02-12'],
  },

  {
    slug: 'hindistan-altin-ucgen',
    title: 'Hindistan: Altın Üçgen',
    subtitle: 'Delhi – Agra – Jaipur ve Tac Mahal',
    destinationSlug: 'hindistan',
    country: 'Hindistan',
    scope: 'yurt-disi',
    categories: ['kultur'],
    photo: 'tajOn',
    gallery: ['tajOn', 'tajKemer', 'tajYansima', 'kerala'],
    days: 7,
    nights: 6,
    groupSize: '4 – 20 kişi',
    price: 38900,
    rating: 4.8,
    reviewCount: 76,
    route: ['Delhi', 'Agra', 'Jaipur'],
    summary:
      'Aşkın anıtı Tac Mahal, Jaipur’un pembe sarayları ve Delhi’nin renkli pazarlarıyla klasik Altın Üçgen rotası.',
    description:
      'Hindistan’ın en görkemli üç şehrini birleştiren Altın Üçgen rotasında; Delhi’nin tarihi yapıları, Agra’da gün doğumunda Tac Mahal ve Jaipur’un pembe kalelerini keşfedeceksiniz. Renkler, kokular ve binlerce yıllık kültür bir arada.',
    highlights: [
      'Gün doğumunda Tac Mahal',
      'Agra Kalesi',
      'Jaipur Amber Kalesi & Şehir Sarayı',
      'Delhi — eski ve yeni şehir turu',
      'Yerel pazar ve baharat deneyimi',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Delhi', desc: 'Delhi’ye varış ve otele yerleşme.', meals: 'Akşam yemeği' },
      { day: 2, title: 'Delhi turu', desc: 'Eski ve yeni Delhi: Kızıl Kale, Jama Camii, Hümayun Türbesi ve Kutub Minar.', meals: 'Kahvaltı' },
      { day: 3, title: 'Delhi – Agra', desc: 'Agra’ya geçiş, Agra Kalesi ve gün batımında Tac Mahal manzarası.', meals: 'Kahvaltı' },
      { day: 4, title: 'Agra – Jaipur', desc: 'Gün doğumunda Tac Mahal ziyareti. Fatehpur Sikri üzerinden Jaipur’a geçiş.', meals: 'Kahvaltı' },
      { day: 5, title: 'Jaipur — Pembe Şehir', desc: 'Amber Kalesi, Şehir Sarayı, Hawa Mahal ve Jantar Mantar.', meals: 'Kahvaltı' },
      { day: 6, title: 'Jaipur – Delhi', desc: 'Delhi’ye dönüş ve serbest alışveriş zamanı.', meals: 'Kahvaltı' },
      { day: 7, title: 'Dönüş', desc: 'Havalimanına transfer ve İstanbul’a dönüş.', meals: 'Kahvaltı' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-10-02', '2026-11-20', '2027-01-15', '2027-02-26'],
  },

  {
    slug: 'tayland-tropik-cennet',
    title: 'Tayland Tropik Cenneti',
    subtitle: 'Bangkok tapınakları ve Phuket koyları',
    destinationSlug: 'tayland',
    country: 'Tayland',
    scope: 'yurt-disi',
    categories: ['doga', 'balayi'],
    photo: 'tayland',
    gallery: ['tayland', 'baliKoy', 'baliTapinak', 'siluet'],
    days: 8,
    nights: 6,
    groupSize: '2 – 18 kişi',
    price: 36900,
    rating: 4.7,
    reviewCount: 94,
    route: ['Bangkok', 'Phuket', 'Phi Phi'],
    summary:
      'Bangkok’un altın tapınakları ve Phi Phi adalarının turkuaz koylarıyla şehir + plaj dengesi mükemmel bir tropik rota.',
    description:
      'Uzak Doğu’nun en sevilen rotalarından Tayland’da; Bangkok’un görkemli tapınakları ve hareketli pazarlarının ardından Phuket ve Phi Phi adalarının cennet plajlarında dinlenin. Macera ve huzur aynı seyahatte.',
    highlights: [
      'Bangkok Büyük Saray & Wat Pho',
      'Yüzen pazar gezisi',
      'Phi Phi adaları tekne turu',
      'Phuket plajlarında serbest zaman',
      'Geleneksel Tayland masajı',
    ],
    itinerary: [
      { day: 1, title: 'İstanbul – Bangkok', desc: 'Bangkok’a uçuş.', meals: '—' },
      { day: 2, title: 'Bangkok varış', desc: 'Varış ve otele yerleşme. Akşam Chao Phraya nehri turu.', meals: 'Akşam yemeği' },
      { day: 3, title: 'Bangkok turu', desc: 'Büyük Saray, Wat Pho yatan Buda ve yüzen pazar gezisi.', meals: 'Kahvaltı' },
      { day: 4, title: 'Bangkok – Phuket', desc: 'Uçuşla Phuket’e geçiş ve sahil otele yerleşme.', meals: 'Kahvaltı' },
      { day: 5, title: 'Phi Phi adaları', desc: 'Tekne turuyla Phi Phi, Maya Bay ve Maymun Plajı.', meals: 'Kahvaltı' },
      { day: 6, title: 'Phuket serbest gün', desc: 'Plaj kaçamağı, spa veya opsiyonel James Bond adası turu.', meals: 'Kahvaltı' },
      { day: 7, title: 'Phuket – Bangkok – dönüş', desc: 'Bangkok aktarmalı dönüş uçuşu.', meals: 'Kahvaltı' },
      { day: 8, title: 'İstanbul varış', desc: 'Yurda varış.', meals: '—' },
    ],
    included: STANDART_DAHIL,
    excluded: STANDART_HARIC,
    departures: ['2026-11-15', '2026-12-13', '2027-01-17', '2027-02-21'],
  },
];

export const featuredTours = tours.filter((t) => t.featured);

export function getTour(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

export function toursByCategory(cat: CategoryId): Tour[] {
  return tours.filter((t) => t.categories.includes(cat));
}

export function relatedTours(tour: Tour, limit = 3): Tour[] {
  return tours
    .filter((t) => t.slug !== tour.slug)
    .map((t) => ({
      t,
      score:
        (t.country === tour.country ? 2 : 0) +
        t.categories.filter((c) => tour.categories.includes(c)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.t);
}

/** Filtre seçenekleri */
export const durationBuckets = [
  { id: 'kisa', label: '1 – 4 gün', test: (d: number) => d <= 4 },
  { id: 'orta', label: '5 – 7 gün', test: (d: number) => d >= 5 && d <= 7 },
  { id: 'uzun', label: '8+ gün', test: (d: number) => d >= 8 },
];

export const priceBuckets = [
  { id: 'p1', label: '0 – 20.000 ₺', test: (p: number) => p < 20000 },
  { id: 'p2', label: '20.000 – 40.000 ₺', test: (p: number) => p >= 20000 && p < 40000 },
  { id: 'p3', label: '40.000 ₺ +', test: (p: number) => p >= 40000 },
];
