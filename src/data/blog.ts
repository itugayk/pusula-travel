import type { PhotoKey } from '../lib/images';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  photo: PhotoKey;
  author: string;
  date: string; // ISO
  readMinutes: number;
  related?: string; // ilgili destinasyon slug
  body: Block[];
  featured?: boolean;
}

export const posts: Post[] = [
  {
    slug: 'kapadokya-balon-turu-rehberi',
    title: 'Kapadokya’da Balon Turu İçin Bilmeniz Gereken 7 Şey',
    excerpt:
      'Hayatınızda bir kez yapacağınız o balon turundan en iyi şekilde faydalanmanız için zamanlama, giyim ve fotoğraf ipuçları.',
    tag: 'İpuçları',
    photo: 'kapadokyaBalon',
    author: 'Deniz Aydın',
    date: '2026-05-18',
    readMinutes: 6,
    related: 'kapadokya',
    featured: true,
    body: [
      { type: 'p', text: 'Kapadokya semalarını dolduran yüzlerce rengârenk balon, dünyanın en ikonik manzaralarından biri. Ancak bu deneyimi unutulmaz kılmak için birkaç küçük detayı bilmekte fayda var.' },
      { type: 'h2', text: '1. En iyi mevsim ve zaman' },
      { type: 'p', text: 'Balonlar yalnızca uygun hava koşullarında, gün doğumundan hemen önce havalanır. Nisan–Haziran ve Eylül–Ekim ayları hem hava hem manzara açısından idealdir. Uçuşlar erken iptal olabileceğinden turunuzu seyahatinizin ilk gününe koymanızı öneririz; böylece olası bir iptalde ikinci bir şansınız olur.' },
      { type: 'h2', text: '2. Ne giymeli?' },
      { type: 'list', items: ['Katmanlı, rahat kıyafetler — sabah serin, gündüz ılık olur', 'Düz tabanlı, kapalı ayakkabı', 'İnce bir şapka ve güneş gözlüğü', 'Saçınızı toplayacak bir aksesuar (brülör sıcak olabilir)'] },
      { type: 'h2', text: '3. Fotoğraf için altın kural' },
      { type: 'p', text: 'En etkileyici kareler, diğer balonların ufukta sıralandığı ilk 20 dakikada çekilir. Telefonunuzu/kameranızı önceden hazır edin, sepet kenarına yaslanıp ufka odaklanın. Panorama modu, balon denizini tek karede yakalamak için harikadır.' },
      { type: 'quote', text: 'Gün doğumunda yüzlerce balonun arasında süzülmek, çoğu gezginin “listemdeki en iyi an” dediği deneyim.' },
      { type: 'h2', text: '4. Güvenlik ve operatör seçimi' },
      { type: 'p', text: 'Sivil havacılık lisanslı, deneyimli pilotlarla çalışan operatörleri tercih edin. Pusula Travel olarak tüm balon turlarımızı yalnızca sertifikalı ve sigortalı firmalarla düzenliyoruz.' },
      { type: 'h2', text: '5. Rezervasyonu önceden yapın' },
      { type: 'p', text: 'Özellikle yüksek sezonda kontenjanlar haftalar öncesinden dolar. Tur paketinize balon turunu ekleterek hem yer garantilemiş hem de genelde daha uygun fiyat yakalamış olursunuz.' },
      { type: 'h2', text: '6. Uçuş sonrası gelenek' },
      { type: 'p', text: 'Birçok operatör, iniş sonrası köpüklü içecek ikramı ve bir “uçuş sertifikası” sunar. Küçük ama keyifli bir final!' },
      { type: 'h2', text: '7. Plan B’yi sevin' },
      { type: 'p', text: 'Hava kapanırsa üzülmeyin; Kapadokya yerden de muhteşem. ATV safari, yeraltı şehirleri ve vadiler yürüyüşü ile dolu dolu bir gün sizi bekliyor.' },
    ],
  },
  {
    slug: 'balayi-icin-romantik-destinasyonlar',
    title: 'Balayı İçin En Romantik 5 Destinasyon',
    excerpt:
      'Gün batımları, özel anlar ve iki kişilik hayaller… İşte çiftlerin en çok tercih ettiği balayı rotaları.',
    tag: 'İlham',
    photo: 'santorini',
    author: 'Selin Korkmaz',
    date: '2026-05-02',
    readMinutes: 5,
    related: 'santorini',
    featured: true,
    body: [
      { type: 'p', text: 'Hayatın en özel başlangıçlarından biri olan balay için doğru destinasyonu seçmek, anıların kalitesini doğrudan belirler. İşte çiftlerin gözdesi 5 rota.' },
      { type: 'h2', text: '1. Santorini, Yunanistan' },
      { type: 'p', text: 'Kaldera manzaralı beyaz evler ve Oia’nın efsane gün batımı ile Santorini, romantizmin başkenti. Özel havuzlu süitler ve kaldera teknesi turu balayı için kusursuz.' },
      { type: 'h2', text: '2. Bali, Endonezya' },
      { type: 'p', text: 'Cangılın ortasındaki villalar, çiçek banyoları ve okyanusa sıfır spa deneyimleri. Doğa ile huzuru birleştiren çiftler için ideal.' },
      { type: 'h2', text: '3. Amalfi Kıyısı, İtalya' },
      { type: 'p', text: 'Renkli kasabalar, limon bahçeleri ve Akdeniz mutfağı. Positano’da gün batımına bakan bir terasta akşam yemeği, klasik bir balayı sahnesi.' },
      { type: 'h2', text: '4. Tayland' },
      { type: 'p', text: 'Phi Phi adalarının turkuaz koyları ve lüks plaj tatil köyleri ile hem macera hem dinlenme bir arada.' },
      { type: 'h2', text: '5. Kapadokya, Türkiye' },
      { type: 'p', text: 'Yurt içinde romantizm arayanlar için: mağara otellerinde konaklama ve gün doğumunda balon turu. Hem yakın hem unutulmaz.' },
      { type: 'quote', text: 'En iyi balayı, ikinizin de hayalini birleştiren rotadır. Gerisini bize bırakın.' },
    ],
  },
  {
    slug: 'ilk-kez-japonya-rehberi',
    title: 'İlk Kez Japonya: Acemiler İçin Pratik Rehber',
    excerpt:
      'Ulaşımdan görgü kurallarına, en iyi rotadan bütçeye kadar ilk Japonya seyahatiniz için bilmeniz gereken her şey.',
    tag: 'Rehber',
    photo: 'fuji',
    author: 'Caner Aksoy',
    date: '2026-04-20',
    readMinutes: 8,
    related: 'japonya',
    body: [
      { type: 'p', text: 'Japonya, ilk kez gidenler için bir o kadar büyüleyici bir o kadar da farklı bir ülke. Doğru hazırlıkla bu kültür şokunu keyfe dönüştürmek mümkün.' },
      { type: 'h2', text: 'Ne zaman gitmeli?' },
      { type: 'p', text: 'İlkbahar (kiraz çiçekleri, Mart sonu–Mayıs) ve sonbahar (kızıl yapraklar, Ekim–Kasım) en güzel mevsimler. Yaz nemli ve sıcak, kış ise kuzeyde karlı olur.' },
      { type: 'h2', text: 'Ulaşım: JR Pass' },
      { type: 'p', text: 'Şehirlerarası seyahat için Japan Rail Pass neredeyse vazgeçilmez. Shinkansen (bullet train) ile Tokyo–Kyoto arası yalnızca ~2.5 saat. Şehir içinde ise IC kart (Suica/Pasmo) hayat kurtarır.' },
      { type: 'h2', text: 'Klasik 7–9 günlük rota' },
      { type: 'list', items: ['Tokyo (3 gece) — Shibuya, Asakusa, Akihabara', 'Hakone & Fuji (1 gece) — kaplıca ve dağ manzarası', 'Kyoto (2–3 gece) — tapınaklar, Gion, Arashiyama', 'Nara (günübirlik) — geyikli park'] },
      { type: 'h2', text: 'Görgü kuralları' },
      { type: 'list', items: ['Toplu taşımada sessiz olun, telefonla konuşmayın', 'Bahşiş kültürü yoktur, gerekmez', 'Ayakkabıları kapı girişinde çıkarın', 'Yürürken yemek yemekten kaçının'] },
      { type: 'quote', text: 'Japonya’da en şaşırtıcı şey, kaosun içindeki olağanüstü düzendir.' },
      { type: 'h2', text: 'Bütçe ipucu' },
      { type: 'p', text: 'Konbini (24 saat açık marketler) hem ekonomik hem lezzetli. Öğle yemekleri akşamlara göre çok daha uygundur; pek çok restoran öğlen “teishoku” menüleri sunar.' },
    ],
  },
  {
    slug: 'bavul-hazirlama-sanati',
    title: 'Bavul Hazırlama Sanatı: Az Eşyayla Çok Gezmek',
    excerpt:
      'Kabin bavuluyla 10 gün gezmek mümkün mü? Profesyonel gezginlerin paketleme sırları burada.',
    tag: 'İpuçları',
    photo: 'flatlay',
    author: 'Deniz Aydın',
    date: '2026-03-30',
    readMinutes: 5,
    body: [
      { type: 'p', text: 'Ağır bavul, seyahatin en büyük düşmanı. Az ama doğru eşyayla yola çıkmak hem özgürlük hem zaman kazandırır.' },
      { type: 'h2', text: '3-3-3 kuralı' },
      { type: 'p', text: 'Bir haftalık seyahat için 3 alt, 3 üst, 3 dış giyim parçası genelde yeterlidir. Birbiriyle kombinlenebilen, nötr renkli parçalar seçin.' },
      { type: 'h2', text: 'Rulo yapın, katlamayın' },
      { type: 'p', text: 'Kıyafetleri rulo yapmak hem yer kazandırır hem buruşmayı azaltır. Paketleme küpleri (packing cubes) ise düzeni bambaşka bir seviyeye taşır.' },
      { type: 'h2', text: 'Olmazsa olmazlar listesi' },
      { type: 'list', items: ['Pasaport + dijital kopya', 'Universal priz adaptörü & powerbank', 'Küçük ilk yardım & ilaç çantası', 'Yedek bir set kıyafet (el bagajında)', 'Katlanabilir su şişesi'] },
      { type: 'quote', text: 'En iyi bavul, taşımayı unuttuğunuz bavuldur.' },
      { type: 'h2', text: 'El bagajı stratejisi' },
      { type: 'p', text: 'Değerli eşyalar, elektronik cihazlar ve bir günlük temel ihtiyaçlar her zaman el bagajında olmalı. Valiziniz kaybolsa bile ilk 24 saatiniz kurtulur.' },
    ],
  },
  {
    slug: 'amalfi-kiyisi-saklı-cennet',
    title: 'Akdeniz’in Saklı Cennetleri: Amalfi Kıyısı',
    excerpt:
      'Positano’dan Ravello’ya, limon bahçelerinden saklı koylara… İtalya’nın en zarif kıyısında bir gezinti.',
    tag: 'Destinasyon',
    photo: 'amalfi',
    author: 'Selin Korkmaz',
    date: '2026-03-12',
    readMinutes: 6,
    related: 'roma',
    body: [
      { type: 'p', text: 'Sarp kayalıklara tutunmuş rengârenk evleri ve turkuaz suyuyla Amalfi Kıyısı, UNESCO Dünya Mirası listesinde yer alan bir Akdeniz mücevheri.' },
      { type: 'h2', text: 'Positano — kartpostal kasabası' },
      { type: 'p', text: 'Denize doğru basamak basamak inen pastel evleriyle Positano, kıyının en fotojenik durağı. Dar sokaklarında kaybolmak başlı başına bir keyif.' },
      { type: 'h2', text: 'Ravello — sanatın terası' },
      { type: 'p', text: 'Yükseklerde, denize hâkim bahçeleriyle Ravello huzurun adresi. Villa Rufolo bahçesinden kıyı manzarası nefes kesici.' },
      { type: 'h2', text: 'Ne yenir?' },
      { type: 'list', items: ['Limoncello — yöreye özgü limon likörü', 'Taze deniz ürünleri & lemon pasta', 'Delizia al limone tatlısı', 'Mozzarella di bufala'] },
      { type: 'quote', text: 'Amalfi’de saatler, bir kahve ve deniz manzarasının ritmine göre akar.' },
      { type: 'h2', text: 'Ulaşım ipucu' },
      { type: 'p', text: 'Kıyı yolu virajlı ve dardır; tekneyle kasabalar arası geçiş hem daha keyifli hem daha hızlıdır. Yüksek sezonda araç yerine feribotu tercih edin.' },
    ],
  },
  {
    slug: 'dubai-col-safarisi-101',
    title: 'Çöl Safarisi 101: Dubai’de Maceraya Hazır mısınız?',
    excerpt:
      'Dune bashing’den çadırda akşam yemeğine, çöl safarisinde sizi nelerin beklediğini ve nasıl hazırlanacağınızı anlatıyoruz.',
    tag: 'Rehber',
    photo: 'dubaiMarina',
    author: 'Murat Şahin',
    date: '2026-02-22',
    readMinutes: 5,
    related: 'dubai',
    body: [
      { type: 'p', text: 'Dubai’nin gökdelenlerinden sadece yarım saat uzaklıkta bambaşka bir dünya başlıyor: altın renkli kum tepeleri ve sonsuz çöl.' },
      { type: 'h2', text: 'Dune bashing nedir?' },
      { type: 'p', text: 'Deneyimli sürücüler eşliğinde 4x4 araçlarla kum tepelerinde adrenalin dolu bir sürüş. Roller coaster sevenler bayılacak; midesi hassas olanlar ön koltuğu tercih etmeli.' },
      { type: 'h2', text: 'Çadırda akşam' },
      { type: 'p', text: 'Gün batımının ardından Bedevi tarzı kampta barbekü ziyafeti, nargile, deve turu, kına ve geleneksel dans gösterileri sizi bekliyor.' },
      { type: 'h2', text: 'Ne giymeli, ne götürmeli?' },
      { type: 'list', items: ['Rahat, hafif kıyafetler ve kapalı ayakkabı', 'Akşam serinliği için ince bir hırka', 'Güneş gözlüğü ve güneş kremi', 'Kamera/telefon için toz korumalı kılıf'] },
      { type: 'quote', text: 'Çölde gün batımı, Dubai’nin tüm ışıltısından daha çok akılda kalıyor.' },
      { type: 'h2', text: 'Kimler için uygun?' },
      { type: 'p', text: 'Aileler, çiftler ve gruplar için uygundur. Hamileler ve ciddi sırt/boyun rahatsızlığı olanların dune bashing yerine yalnızca akşam kampını tercih etmesi önerilir.' },
    ],
  },
];

export const featuredPosts = posts.filter((p) => p.featured);

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function recentPosts(limit = 3): Post[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, limit);
}
