// "Neden Pusula?" — güven veren öğeler

export type IconName =
  | 'compass'
  | 'users'
  | 'shield'
  | 'guide'
  | 'wallet'
  | 'support'
  | 'leaf'
  | 'star';

export interface Feature {
  icon: IconName;
  title: string;
  desc: string;
}

export const features: Feature[] = [
  {
    icon: 'guide',
    title: 'Uzman Yerel Rehberler',
    desc: 'Her rotada, gittiğiniz bölgeyi avucunun içi gibi bilen, deneyimli ve tutkulu rehberler eşlik eder.',
  },
  {
    icon: 'users',
    title: 'Küçük Gruplar',
    desc: 'Ortalama 12 kişilik butik gruplarla daha samimi, daha esnek ve daha keyifli bir seyahat deneyimi.',
  },
  {
    icon: 'shield',
    title: 'Güvence & TÜRSAB',
    desc: 'A grubu seyahat acentesi güvencesi, kapsamlı sigorta ve %100 fiyat şeffaflığı.',
  },
  {
    icon: 'wallet',
    title: 'Sürpriz Yok Fiyat',
    desc: 'Gördüğünüz fiyat ödediğiniz fiyattır. Gizli ücret yok, esnek iptal ve taksit imkânı var.',
  },
  {
    icon: 'support',
    title: '7/24 Seyahat Desteği',
    desc: 'Yola çıktığınız andan döndüğünüz ana kadar, her an ulaşabileceğiniz Türkçe destek hattı.',
  },
  {
    icon: 'compass',
    title: 'Özenle Tasarlanmış Rotalar',
    desc: 'Her program, en iyi mevsim ve en doğru sırayla; bizzat keşfedip deneyimleyerek tasarlanır.',
  },
];

// Garanti rozetleri (hero / cta altı)
export const guarantees = [
  'Esnek iptal & değişiklik',
  'En iyi fiyat garantisi',
  'Anında rezervasyon onayı',
  'Güvenli ödeme',
];
