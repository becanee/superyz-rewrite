# superYZ — Website Jasa Web Profile

Website bisnis **superYZ**: jasa pembuatan web profile untuk personal, UMKM, dan bisnis lokal.

Dibangun dengan **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**.
Gaya visual mengikuti referensi di `docs/design-references/`:
body abu terang, card putih, card hitam untuk emphasis, aksen kuning.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Build produksi:

```bash
npm run build
npm start
```

## Yang Sudah Jadi

- Homepage lengkap: hero, trust bar, layanan (bento), keunggulan, contoh arah desain, proses, harga, FAQ, kontak.
- 3 paket harga: Starter Rp200rb, Bisnis Rp249rb, Pro Rp329rb.
- Form order yang menyusun pesan lalu membuka WhatsApp.
- SEO dasar: metadata, Open Graph, JSON-LD, sitemap, robots.
- Responsif di HP dan desktop.
- Halaman 404.

## Konfigurasi

Salin `.env.example` menjadi `.env.local`:

```bash
cp .env.example .env.local
```

Isi:

```env
NEXT_PUBLIC_SITE_URL=https://superyz.com
NEXT_PUBLIC_WHATSAPP_NUMBER=628xxxxxxxxxx
NEXT_PUBLIC_EMAIL=halo@superyz.com
```

Nomor WhatsApp **dipakai untuk form order** dan tidak ditampilkan di halaman.
Email juga tidak ditampilkan di halaman publik.

## Mau Mengubah Apa?

| Kebutuhan | File |
|---|---|
| Nama bisnis, tagline, jam kerja | `src/content/site.ts` |
| Nomor WhatsApp & email (tidak tampil publik) | `.env.local` |
| Paket, harga, fitur | `src/content/services.ts` |
| Proses kerja | `src/content/process.ts` |
| FAQ | `src/content/faq.ts` |
| Jenis website / contoh | `src/content/portfolio.ts` |
| Teks section homepage | `src/components/sections/*.tsx` |
| Warna, font, background | `src/app/globals.css` |
| Logo | `src/components/shared/logo.tsx` |
| SEO | `src/app/layout.tsx` |

Harga ada di dua tempat: `price` (angka) dan `priceLabel` (teks singkat).
Ubah keduanya kalau mengganti harga.

## Struktur

```text
src/
├─ app/
│  ├─ layout.tsx          # font, metadata, JSON-LD
│  ├─ page.tsx            # homepage
│  ├─ globals.css         # design token
│  ├─ robots.ts
│  ├─ sitemap.ts
│  └─ not-found.tsx
├─ components/
│  ├─ layout/             # Navbar, Footer, Container
│  ├─ sections/           # Hero, Services, Pricing, FAQ, Contact, dll.
│  ├─ shared/             # Logo, BrowserMockup
│  └─ ui/                 # Button, Badge
├─ content/               # data & teks yang mudah diubah
├─ lib/                   # utils, WhatsApp
└─ types/                 # tipe bersama
```

Folder `src/app/(marketing)` dan `(legal)` masih disiapkan untuk halaman
tambahan (layanan, portofolio, blog, privasi) yang belum dibuat.

## Preview

Tangkapan layar hasil render terbaru ada di `docs/preview/`:

- `desktop-hero.png`, `desktop-full.png`
- `mobile-hero.png`, `mobile-full.png`
- `mobile-pricing.png`, `mobile-contact.png`, `mobile-services.png`
- `desktop-pricing.png`, `desktop-footer.png`, `mobile-footer.png`

## Performa

Halaman ini sengaja dibuat ringan supaya tetap enak dibuka di laptop lama
atau HP kelas bawah.

Hasil ukur build produksi (localhost):

| Metrik | Nilai |
|---|---|
| Total transfer (HTML+CSS+JS+font) | ~183 KB |
| First Contentful Paint | ~0.14 s |
| Largest Contentful Paint | ~0.14 s |
| Cumulative Layout Shift | 0 |
| Frame saat scroll | 60 FPS, 0 frame lambat |
| Sama, dengan CPU diperlambat 4x | 60 FPS, 0 frame lambat |

Cara mencapainya:

- Tidak ada `filter: blur()` sama sekali. Semua glow memakai
  `radial-gradient` (lihat `.glow` di `globals.css`), yang jauh lebih murah.
- Tidak ada `backdrop-blur` dan tidak ada grain overlay full-screen.
- Animasi hanya memakai `transform`/`opacity`, dan marquee otomatis berhenti
  saat di luar layar (komponen `Marquee`).
- Bayangan besar diganti bayangan tipis.
- Semua animasi mati otomatis jika pengguna memilih "reduce motion".

Kalau menambah efek baru, jaga aturan di atas: **jangan** pakai blur filter
besar, `backdrop-filter`, atau animasi pada `box-shadow`/`filter`.

## Catatan Konten

- **Portofolio masih berupa mockup**, bukan hasil kerja klien. Ganti setelah ada proyek nyata.
- **Testimoni belum ada** karena belum ada data asli. Tambahkan section setelah punya testimoni.
- **Domain di paket** ditulis "penamaan domain". Sesuaikan detail TLD dan perpanjangan di `src/content/services.ts` dan FAQ.
- **Harga** diasumsikan dalam rupiah: 200 = Rp200.000, 249 = Rp249.000, 329 = Rp329.000.

## Deploy

Paling mudah ke Vercel:

1. Push folder ini ke GitHub.
2. Import repo di `vercel.com`.
3. Tambahkan environment variables yang sama seperti `.env.local`.
4. Deploy.