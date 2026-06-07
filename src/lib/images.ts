// Unsplash CDN görsel yardımcısı — tüm ID'ler içerik bakımından doğrulanmıştır.
const CDN = 'https://images.unsplash.com/photo-';

type ImgOpts = { w?: number; h?: number; q?: number };

/** Unsplash görsel URL'i üretir (auto-format + crop). */
export function img(id: string, { w = 1200, h, q = 80 }: ImgOpts = {}): string {
  const p = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) });
  if (h) p.set('h', String(h));
  return `${CDN}${id}?${p.toString()}`;
}

/** İçeriği görsel olarak doğrulanmış foto kimlikleri. */
export const PHOTO = {
  kapadokyaBalon: '1641128324972-af3212f0f6bd',   // Kapadokya sıcak hava balonları
  kapadokyaCift: '1530789253388-582c481c54b0',    // Kapadokya — çift & balonlar
  galata: '1524231757912-21f4fe3a7200',           // İstanbul Galata Kulesi
  santorini: '1533105079780-92b9be482077',        // Santorini beyaz evler
  mykonos: '1601581875309-fafbf2d3ed3a',          // Mykonos kıyısı
  baliTapinak: '1518548419970-58e3b4079ab2',      // Bali — Tanah Lot tapınağı
  baliKoy: '1604999565976-8913ad2ddb7c',          // Bali — turkuaz koy
  amalfi: '1612698093158-e07ac200d44e',           // Amalfi kıyısı, İtalya
  paris: '1502602898657-3e91760cbb34',            // Paris — Eyfel Kulesi
  fuji: '1526481280693-3bfa7568e0f3',             // Japonya — Fuji & pagoda
  kyoto: '1545569341-9eb8b30979d9',               // Kyoto — sonbahar
  tokyo: '1542051841857-5f90071e7989',            // Tokyo — Shibuya gece
  dubaiBurj: '1518684079-3c830dcef090',           // Dubai — Burj Al Arab
  dubaiMarina: '1528702748617-c64d49f918af',      // Dubai Marina
  kerala: '1602216056096-3b40cc0c9944',           // Kerala — backwaters
  tajKemer: '1548013146-72479768bada',            // Tac Mahal — kemer
  tajOn: '1564507592333-c60657eea523',            // Tac Mahal — önden
  tajYansima: '1524492412937-b28074a5d7da',       // Tac Mahal — yansıma
  tayland: '1589394815804-964ed0be2eb5',          // Tayland — Phi Phi adaları
  akropolis: '1555993539-1732b0258235',           // Atina — Akropolis
  misir: '1539768942893-daf53e448371',            // Mısır — piramitler & develer
  vatikan: '1531572753322-ad063cecc140',          // Roma — Vatikan meydanı
  nyc: '1538970272646-f61fabb3a8a2',              // New York — Times Square
  rockies: '1493246507139-91e8fad9978e',          // Kanada — Moraine Gölü
  karliDag: '1605649487212-47bdab064df7',         // Karlı dağlar & orman
  colYolu: '1500530855697-b586d89ba3ee',          // Çöl yolu — kızıl kayalar
  van: '1469854523086-cc02fe5d8800',              // Sarı karavan — yol
  flatlay: '1488646953014-85cb44e25828',          // Seyahat planlama flatlay
  gezgin: '1503220317375-aaad61436b1b',           // Sırt çantalı gezgin — dağ gölü
  siluet: '1473625247510-8ceb1760943f',           // Gezgin silüeti & valiz, günbatımı
} as const;

export type PhotoKey = keyof typeof PHOTO;

/** Anahtar üzerinden URL üreten kısayol. */
export function photo(key: PhotoKey, opts?: ImgOpts): string {
  return img(PHOTO[key], opts);
}
