# DESIGN.md — superYZ

Direction for this site. Read with `antislop` and `antislop-ui`.

## Reading

Pembuat website profil untuk personal, UMKM, dan bisnis lokal Indonesia. Bahasa visual: **dark-amber editorial**. Dial: **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Identity

| Field | Decision | Reason |
|---|---|---|
| Accent | `#ffd400` | Warna dari brand mark YZ. Satu aksen, dipakai hanya di titik keputusan (CTA utama, penanda langkah aktif, satu wash bawah hero). |
| Base | `#0a0a0a` (dark) + `#f2f1ec` (paper) | Brand mark adalah tile kuning di atas hitam; situs memakai pasangan yang sama supaya logo dan halaman terbaca satu identitas. Bukan "dark karena terlihat tech". |
| Text | `#111` di paper, `#fff` di dark | Kontras >= 4.5:1 untuk body; abu-abu hanya untuk label sekunder dengan kontras terverifikasi. |
| Type | Geist (display + body) | Grotesque netral dengan aperture rapat; tahan di 84px dan tetap tenang di 14px. Alasan fungsional, bukan default library. |
| Radius | 12 (kontrol) / 20 (kartu) / 999 (hanya badge status) | Radius dipakai sebagai hierarki: kontrol lebih tegas, permukaan lebih lembut. |
| Motif | **Measure rule** | Garis rambut dengan tick aksen di kiri dan nomor indeks di kanan, membuka tiap section. Bahasa "lembar spesifikasi" untuk jasa yang menjual ketelitian. |

## Rhythm (RHYTHM 3)

Sections deliberately alternate composition, never the same eyebrow + h2 + grid:

1. Hero: single column, display type, hairline stat row.
2. Audience: static wrapping index (no endless marquee).
3. Layanan: asymmetric lead + hairline rows.
4. Kenapa: offset reason rail (varying widths, large numerals).
5. Contoh: specimen wall, first item wide.
6. Proses: dark band, connected timeline with a line that draws on scroll.
7. Harga: stacked comparison rows, one row highlighted.
8. FAQ: split, narrow lede left, accordion right.
9. Kontak: dark canvas, form right, details left.

## Motion (MOTION 2)

| Motion | Purpose |
|---|---|
| Section reveal | Content arrives with its section; one reveal per section, not per element. |
| Stagger | Only inside lists where order matters (steps, features). |
| Hover lift | Only on surfaces that navigate somewhere. |
| Timeline draw | Shows the actual sequence of the 4-step process. |
| Accordion height | Reveals answer under the question. |

No infinite loops. No idle pulses. All disabled under `prefers-reduced-motion`.

## Honesty

- Prices (Rp200rb / Rp249rb / Rp329rb), durations, and feature lists come from the client's own content.
- Portfolio previews are labelled as design-direction mockups, not client work.
- No testimonials, no invented statistics, no fake avatars.
- Form opens WhatsApp with the composed message; no phone number is invented.
