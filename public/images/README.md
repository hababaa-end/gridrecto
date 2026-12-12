# Portfolio, Background, Avatar & Social Assets Guide

## 1. Portfolio Case Studies (`/public/images/work/`)
Cara mengganti gambar cover untuk 4 studi kasus di Bento grid:

1. Siapkan gambar baru dengan rasio **16:10** (misalnya `1600x1000` px). Format **WebP** atau **JPG** disarankan supaya loading cepat.
2. Simpan file di folder yang sesuai dengan nama file **persis sama**:
   - `public/images/work/veltrix-ai/cover.webp`
   - `public/images/work/aurelia-botanicals/cover.webp`
   - `public/images/work/pulsepay/cover.webp`
   - `public/images/work/nordic-roast/cover.webp`
3. Jika salah satu gambar dihapus atau gagal dimuat, komponen `SmartImage` akan otomatis menampilkan dark gradient fallback khas masing-masing proyek tanpa ikon gambar rusak.
4. Jika kamu mengganti format ke `.jpg` atau `.png`, perbarui path `image` pada proyek terkait di `src/data/caseStudies.js`.

## 2. Background Textures (`/public/images/backgrounds/`)
Cara mengganti tekstur background gelap (misalnya dengan aset gelap dari Freepik atau Magnific):

1. Siapkan gambar gelap widescreen **16:9** (lebar disarankan `1920px`, format **WebP** atau **JPG**). Pilih gambar dengan kontras rendah/gelap agar teks tetap mudah dibaca.
2. Timpa file berikut dengan nama yang sama:
   - `public/images/backgrounds/hero-obsidian-waves.webp` (Hero section)
   - `public/images/backgrounds/pricing-architectural-ridges.webp` (Pricing section)
   - `public/images/backgrounds/cta-metallic-fold.webp` (Card Final CTA)
3. Komponen `SectionBackdrop` otomatis menambahkan vignette fade ke `#0A0A0C` di tepi dan mengabaikan file secara bersih jika gambar dihapus.

## 3. Client Portrait Avatars (`/public/images/avatars/`)
Foto profil klien di section **Client Notes** (`Testimonials`), ukuran **1:1** (`256x256` px, WebP):
- `public/images/avatars/maya-lindqvist.webp`
- `public/images/avatars/claire-beaumont.webp`
- `public/images/avatars/henrik-solberg.webp`

Jika file dihapus, komponen otomatis menampilkan avatar inisial (`ML`, `CB`, `HS`).

## 4. Footer Social Icons (`/public/images/social/`)
Ikon PNG sosial media untuk bagian **Social** di Footer:
- `public/images/social/instagram.png`
- `public/images/social/dribbble.png`
- `public/images/social/linkedin.png`
- `public/images/social/behance.png`
