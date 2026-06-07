// Biçimlendirme yardımcıları (Türkçe)

const AYLAR = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz',
  'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
];

const AYLAR_UZUN = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

/** 8900 -> "8.900" */
export function formatPrice(n: number): string {
  return n.toLocaleString('tr-TR');
}

/** "2026-07-12" -> "12 Tem 2026" */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${AYLAR[m - 1]} ${y}`;
}

/** "2026-07-12" -> "12 Temmuz 2026" */
export function formatDateLong(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${AYLAR_UZUN[m - 1]} ${y}`;
}

/** Gün/gece etiketi: "3 gün 2 gece" */
export function nightsLabel(days: number, nights: number): string {
  return `${days} gün ${nights} gece`;
}
