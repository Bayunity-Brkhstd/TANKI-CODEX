# Tanki Online Codex

Ensiklopedia komunitas berbahasa Indonesia untuk menjelajahi perlengkapan dan mekanik Tanki Online. Dibangun dengan React dan Vite.

> Proyek komunitas tidak resmi dan tidak berafiliasi dengan Tanki Online.

## Fitur

- Katalog augmen, turret, hull, Overdrive, drone, modul, granat, dan skin.
- Pencarian, filter, detail item, daftar tersimpan, serta perbandingan augmen.
- Tabel statistik turret dan hull yang disarikan dari arsip lokal.
- Ringkasan referensi berbahasa Indonesia untuk mode pertempuran, kerusakan, peta, cat, pangkat, dan supply.
- Tata letak responsif untuk desktop dan perangkat seluler.

## Menjalankan secara lokal

Memerlukan Node.js dan npm.

```bash
npm ci
npm run dev
```

Vite akan menampilkan alamat lokal di terminal. Untuk membuat dan melihat build produksi:

```bash
npm run build
npm run preview
```

## Struktur proyek

```text
src/
  components/       Komponen React untuk navigasi, kartu, detail, dan referensi
  data/codex.json   Data katalog yang digunakan aplikasi
  lib/              Label, pemrosesan katalog, dan pembaca tabel arsip
  App.jsx           Halaman dan alur utama aplikasi
  styles.css        Gaya dan tata letak responsif
archive doc/
  hulls detail/     Arsip statistik hull
  turrets detail/   Arsip statistik turret
  additional details/
                    Sumber ringkasan referensi
```


## Hukum
Setiap aset yang disalin tunduk pada [Pedoman Konten Penggemar](https://en.tankiwiki.com/Creating_Fan_Content_Guide) Tanki Online dan hanya boleh digunakan untuk menghasilkan konten penggemar seperti karya seni penggemar.

> Penggunaan model, peta, atau aset dalam game lainnya di luar lingkup permainan Tanki Online atau karya seni penggemar tidak diperbolehkan.

## Sumber

Informasi dan data permainan dirangkum dari [Tanki Online Wiki](https://en.tankiwiki.com/). Tautan ke artikel sumber tersedia di halaman referensi dan dialog detail. Data dapat berubah mengikuti pembaruan permainan; periksa sumber untuk informasi terbaru.
