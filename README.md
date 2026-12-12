# Website UMKM Soto Tauto Lani

Website UMKM Soto Tauto Lani merupakan website sederhana yang dibuat untuk memperkenalkan usaha kuliner Soto Tauto Lani kepada pengunjung. Website ini menyediakan informasi usaha, katalog produk, galeri, dan halaman kontak.

## Fitur Website

- **Beranda:** Menampilkan informasi utama usaha.
- **Tentang:** Menampilkan profil dan informasi usaha.
- **Produk:** Menampilkan katalog produk yang dimuat dari file JSON, dilengkapi filter kategori dan FAQ accordion.
- **Galeri:** Menampilkan dokumentasi gambar usaha dan produk.
- **Kontak:** Menyediakan formulir kontak dengan validasi input.
- **Preferensi Kontak:** Menyimpan preferensi pengguna menggunakan localStorage.
- **Newsletter:** Menyediakan formulir newsletter dengan validasi.

## Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- JSON
- localStorage

## Struktur Folder

```text
website-umkm/
├── css/
├── js/
├── data/
│   └── products.json
├── images/
├── index.html
├── tentang.html
├── produk.html
├── galeri.html
├── kontak.html
└── README.md
```

## Cara Menjalankan Website

1. Clone atau download repository ini.
2. Buka folder `website-umkm` menggunakan Visual Studio Code.
3. Pastikan ekstensi Live Server sudah terpasang.
4. Klik kanan file `index.html`.
5. Pilih **Open with Live Server**.
6. Website akan terbuka melalui browser.

Live Server digunakan agar fitur pemuatan data produk menggunakan Fetch API dapat berjalan dengan baik.

## Live Website

https://ladyfathimah7-bot.github.io/website-umkm/

## Catatan QA

Pengujian akhir dilakukan pada halaman beranda, tentang, produk, galeri, dan kontak.

Pemeriksaan meliputi:
- Navigasi antarhalaman.
- Tampilan dan fungsi katalog produk.
- Filter produk dan FAQ accordion.
- Validasi formulir kontak.
- Penyimpanan preferensi menggunakan localStorage.
- Tampilan responsif.
- Pemeriksaan Console dan Network melalui DevTools.
- Pengujian aksesibilitas dan Lighthouse.

## Sumber Aset

Beberapa gambar referensi diperoleh dari Pinterest dan diedit menggunakan Canva. Logo website dibuat dengan Canva berdasarkan referensi visual dari AI.

## Batasan Proyek

- Website belum menggunakan backend dan database.
- Data produk disimpan dalam file JSON.
- Preferensi kontak disimpan secara lokal melalui localStorage.
- Formulir belum terhubung dengan layanan pengiriman pesan atau database.
- Newsletter masih berupa fitur sisi frontend.