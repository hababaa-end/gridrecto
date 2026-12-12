# Portfolio Images Guide

Cara mengganti gambar cover untuk 4 studi kasus di Bento grid:

1. Siapkan gambar baru dengan rasio **16:10** (misalnya `1600x1000` px). Format **WebP** atau **JPG** disarankan supaya loading cepat.
2. Simpan file di folder yang sesuai dengan nama file **persis sama**:
   - `public/images/work/veltrix-ai/cover.webp`
   - `public/images/work/aurelia-botanicals/cover.webp`
   - `public/images/work/pulsepay/cover.webp`
   - `public/images/work/nordic-roast/cover.webp`
3. Jika salah satu gambar dihapus atau gagal dimuat, komponen `SmartImage` akan otomatis menampilkan dark gradient fallback khas masing-masing proyek tanpa ikon gambar rusak.
4. Jika kamu mengganti format ke `.jpg` atau `.png`, perbarui path `image` pada proyek terkait di `src/data/caseStudies.js`.
