# ----------------------------------------------------------------------------
# Pusula Travel — çok aşamalı Docker imajı
# 1) Node ile Astro statik çıktısını derle  2) nginx ile servis et
# ----------------------------------------------------------------------------

# --- Build aşaması ---
FROM node:22-alpine AS build
WORKDIR /app

# Bağımlılıkları önbelleğe almak için önce manifest dosyaları
COPY package.json package-lock.json ./
RUN npm ci

# Kaynakları kopyala ve derle
COPY . .
RUN npm run build

# --- Çalışma aşaması (nginx) ---
FROM nginx:1.27-alpine AS runtime

# Özel nginx yapılandırması
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Derlenmiş statik site
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# Basit sağlık kontrolü
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
