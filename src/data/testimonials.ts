export interface Testimonial {
  name: string;
  trip: string;
  rating: number;
  text: string;
  initials: string;
  // Avatar yerine renkli baş harf rozeti kullanıyoruz (harici görsel bağımlılığı yok)
  color: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Elif & Mert Yıldız',
    trip: 'Santorini & Mykonos Balayı',
    rating: 5,
    text: 'Balayımız için Pusula’yı seçtik ve hiç pişman olmadık. Otel seçimleri, transferler, her şey kusursuzdu. Oia’daki gün batımı akşam yemeği sürprizi için ayrıca teşekkürler!',
    initials: 'EM',
    color: 'bg-rose-500',
  },
  {
    name: 'Caner Aksoy',
    trip: 'Japonya Keşfi',
    rating: 5,
    text: 'Rehberimiz Japonya kültürüne o kadar hâkimdi ki tur adeta bir belgesele dönüştü. Bullet train ve Fuji manzarası unutulmazdı. Organizasyon dakikası dakikasına işledi.',
    initials: 'CA',
    color: 'bg-ocean-500',
  },
  {
    name: 'Selin Demirtaş',
    trip: 'Kapadokya Masalı',
    rating: 5,
    text: 'Hafta sonu kaçamağı için ideal. Balon turu hayatımın deneyimiydi. Küçük grup olması her şeyi çok daha keyifli yaptı, kalabalıkta kaybolmadık.',
    initials: 'SD',
    color: 'bg-sunset-500',
  },
  {
    name: 'Ahmet Korkmaz',
    trip: 'Klasik İtalya',
    rating: 5,
    text: 'Roma ve Amalfi rotası muhteşemdi. Restoran önerileri bile harikaydı. Fiyatta hiçbir sürprizle karşılaşmadık, baştan ne söylendiyse o oldu. Kesinlikle tekrar.',
    initials: 'AK',
    color: 'bg-emerald-600',
  },
  {
    name: 'Zeynep & Burak',
    trip: 'Büyülü Bali',
    rating: 5,
    text: 'Bali’de hem doğayı hem huzuru bir arada yaşadık. Nusa Penida turu inanılmazdı. Pusula ekibi taleplerimizi tek tek dinledi ve programı bize göre uyarladı.',
    initials: 'ZB',
    color: 'bg-teal-600',
  },
  {
    name: 'Murat Şahin',
    trip: 'Dubai Lüks Kaçamak',
    rating: 4,
    text: 'Çöl safarisi ve Burj Khalifa beklentimin üzerindeydi. Otel 5 yıldızın hakkını veriyordu. Sadece serbest zaman biraz daha fazla olabilirdi; onun dışında kusursuz.',
    initials: 'MŞ',
    color: 'bg-ocean-700',
  },
];

export const ratingSummary = {
  average: 4.9,
  count: 2480,
  platform: 'Google & TripAdvisor',
};
