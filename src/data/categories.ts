import type { PhotoKey } from '../lib/images';

export type CategoryId = 'kultur' | 'doga' | 'luks' | 'balayi';

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  description: string;
  photo: PhotoKey;
  icon: 'landmark' | 'mountain' | 'diamond' | 'heart';
  accent: string; // tailwind degrade sınıfı
}

export const categories: Category[] = [
  {
    id: 'kultur',
    name: 'Kültür Turları',
    short: 'Kültür',
    description:
      'Antik kentler, müzeler ve yerel hikâyeler. Bir destinasyonun ruhunu uzman rehberlerle derinlemesine keşfedin.',
    photo: 'akropolis',
    icon: 'landmark',
    accent: 'from-ocean-500 to-ocean-700',
  },
  {
    id: 'doga',
    name: 'Doğa Turları',
    short: 'Doğa',
    description:
      'Dağlar, göller, tropik ormanlar ve eşsiz manzaralar. Doğanın kalbinde nefes kesen rotalar.',
    photo: 'rockies',
    icon: 'mountain',
    accent: 'from-emerald-500 to-ocean-600',
  },
  {
    id: 'luks',
    name: 'Lüks Turlar',
    short: 'Lüks',
    description:
      '5 yıldızlı oteller, özel transferler ve birinci sınıf deneyimler. Seyahatin en konforlu hali.',
    photo: 'dubaiBurj',
    icon: 'diamond',
    accent: 'from-sunset-500 to-sunset-700',
  },
  {
    id: 'balayi',
    name: 'Balayı Turları',
    short: 'Balayı',
    description:
      'Çiftlere özel romantik rotalar, gün batımı akşam yemekleri ve unutulmaz anlar. Aşkınıza yakışan bir başlangıç.',
    photo: 'santorini',
    icon: 'heart',
    accent: 'from-rose-500 to-sunset-500',
  },
];

export function getCategory(id: CategoryId): Category | undefined {
  return categories.find((c) => c.id === id);
}

export const categoryName: Record<CategoryId, string> = {
  kultur: 'Kültür',
  doga: 'Doğa',
  luks: 'Lüks',
  balayi: 'Balayı',
};
