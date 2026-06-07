# Pusula Travel 🧭

Butik **tur & seyahat acentesi** demo sitesi. Gezgin ruhuna hitap eden, premium bir portfolyo
vitrini. Yurt içi/yurt dışı butik turlar — kültür, doğa, lüks ve balayı.

**Canlı demo:** [seyahat.demo.dijifa.com](https://seyahat.demo.dijifa.com)

---

## ✨ Özellikler

- **Sinematik hero** — destinasyon görseli, Ken Burns zoom, parallax ve arama widget'ı (destinasyon/tarih/tip)
- **Tur kataloğu** — kategori / süre / fiyat / destinasyon filtreleri + sıralama (tamamen statik, JS ile)
- **Tur detay sayfaları** — gün gün program (akordeon), galeri (lightbox), dahil/hariç, rezervasyon formu
- **İnteraktif destinasyon haritası** — animasyonlu rota pinleri ve uçuş rotaları
- **Gezi rehberi (blog)** — etiket filtreli liste + detay sayfaları
- **Animasyonlar** — GSAP ScrollTrigger scroll-reveal, sayaçlar, kart hover lift, Lenis akıcı kaydırma
- **SEO** — JSON-LD (`TravelAgency`, `TouristTrip`, `Article`, `BreadcrumbList`), Open Graph, sitemap
- **Erişilebilirlik** — `prefers-reduced-motion` desteği, klavye odağı, anlamlı etiketler
- **Tamamen duyarlı** — mobil öncelikli, bento ızgaralar

## 🛠 Teknoloji

| Katman      | Araç                              |
|-------------|-----------------------------------|
| Framework   | [Astro](https://astro.build) 5 (statik çıktı) |
| Stil        | [Tailwind CSS](https://tailwindcss.com) v4 (`@tailwindcss/vite`) |
| Animasyon   | [GSAP](https://gsap.com) + ScrollTrigger, [Lenis](https://lenis.darkroom.engineering/) |
| Fontlar     | Outfit (başlık) + Inter (gövde) |
| Görseller   | Unsplash CDN |
| Sunum       | nginx (Docker) |

## 🎨 Marka

- **Palet:** okyanus mavisi `#1d6d8a` · kum/krem · gün batımı turuncu `#e88b3a`
- **Tipografi:** başlıklar Outfit, gövde Inter

## 🚀 Geliştirme

```bash
npm install      # bağımlılıklar
npm run dev      # geliştirme sunucusu (localhost:4321)
npm run build    # dist/ klasörüne statik derleme
npm run preview  # üretim çıktısını önizle
```

## 🐳 Docker

Çok aşamalı imaj (Astro derleme → nginx servis):

```bash
docker build -t pusula-travel .
docker run -p 8080:80 pusula-travel
# http://localhost:8080
```

## 📁 Yapı

```
src/
├── components/        # Header, Footer, kartlar, ikonlar, formlar
│   └── home/          # ana sayfa bölümleri
├── data/              # turlar, destinasyonlar, blog, yorumlar (TS)
├── layouts/           # BaseLayout (SEO + head)
├── lib/               # görsel & biçimlendirme yardımcıları
├── pages/             # rotalar (turlar, destinasyonlar, blog, ...)
├── scripts/           # GSAP/Lenis animasyon başlatma
└── styles/            # Tailwind tema + global stiller
```

---

> Bu bir **demo** projesidir. Tüm içerik (turlar, fiyatlar, yorumlar) örnek amaçlıdır.
> Görseller [Unsplash](https://unsplash.com) üzerinden sağlanmaktadır.
