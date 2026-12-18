# Hyundai Adisucipto Yogyakarta: Prototipe Website (Laporan KP)

Prototipe website sales Hyundai Adisucipto Yogyakarta (Home, Product, About) dengan HTML, CSS, dan JavaScript murni, dibuat sebagai bahan laporan kerja praktik (KP). Tidak perlu instalasi atau build.

Website yang aktif dipakai sales adalah **[jogja-hyundai.id](https://jogja-hyundai.id)**, dibangun dan dikelola lewat CMS Hostinger Website Builder. Repo ini adalah versi coding manualnya.

## Cara menjalankan di VS Code

1. Clone atau unduh repo ini, lalu buka di VS Code (**File → Open Folder**).
2. Pasang ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

Cara lain: klik dua kali `index.html` untuk membukanya langsung di browser.

> Gambar, font, dan peta diambil dari internet (CDN situs asli, Google Fonts, dan Google Maps), jadi pastikan laptop terhubung ke internet.

## Struktur

```
index.html     Halaman Home: hero, About Me, Our Services, Contact
product.html   Katalog 11 model mobil, banner, My Hyundai CARE, testimoni
about.html     Driven by Innovation, lokasi, jam buka, peta
css/style.css  Tampilan (navy + emas, responsif sampai layar HP)
js/data.js     Data yang mudah diubah: kontak, sosial media, daftar mobil, harga
js/main.js     Header, footer, kartu produk, form, dan animasi muncul saat scroll
```

## Mengubah konten

- **Harga atau daftar mobil**: edit array `PRODUCTS` di `js/data.js`.
- **Nomor WhatsApp, email, atau sosial media**: edit objek `SITE` di `js/data.js`.
- **Form "Send Message"**: mengirim isi form ke WhatsApp sales.
