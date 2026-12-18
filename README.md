# Portofolio Raihan Fatahillah C

Website portofolio pribadi untuk siswa SMK jurusan Teknik Komputer dan Jaringan (TKJ).
Dibangun dengan HTML5, CSS3, dan Vanilla JavaScript tanpa framework, sehingga ringan dan mudah dipelajari.

## Fitur

- Navbar transparan dengan efek blur, sticky saat di-scroll, dan indikator navigasi animasi
- Menu hamburger untuk tampilan mobile
- Hero section dengan animasi masuk saat halaman pertama kali dibuka
- Mode terang dan gelap (pilihan disimpan di browser)
- Animasi reveal saat scroll menggunakan Intersection Observer
- Timeline pengalaman dan kartu skill
- Contact form dengan validasi JavaScript
- Tombol kembali ke atas dan progress bar saat scroll
- Responsif untuk desktop, tablet, dan smartphone

## Struktur Folder

```
portfolio/
├── index.html          Struktur halaman utama
├── css/
│   └── style.css       Seluruh styling, variabel warna, dan responsive layout
├── js/
│   └── script.js       Interaksi: navbar, menu, tema, animasi, validasi form
├── assets/
│   ├── images/
│   │   └── profile.svg Foto profil placeholder (ganti dengan foto Anda)
│   ├── icons/          Tempat ikon tambahan (opsional)
│   └── documents/      Tempat file CV (CV-Raihan-Fatahillah.pdf)
├── vercel.json         Konfigurasi deployment Vercel
└── README.md           Dokumentasi ini
```

## Cara Mengganti Data

Semua data pribadi ada di `index.html`. Cari teks berikut dan ganti sesuai kebutuhan:

| Bagian | Yang diganti |
| --- | --- |
| Hero | Nama, role, dan deskripsi singkat |
| About | Paragraf perkenalan dan kartu informasi |
| Skills | Kartu hard skill dan soft skill |
| Projects | Judul, deskripsi, dan tag project (label "Contoh" bisa dihapus) |
| Experience | Timeline pendidikan dan PKL |
| Contact | Nomor WhatsApp, email, Instagram, dan username GitHub |

**Foto profil:** simpan foto Anda sebagai `assets/images/profile.jpg`, lalu ubah `src` pada tag `<img>` di hero section menjadi `assets/images/profile.jpg`. Disarankan ukuran sekitar 800 x 1000 px dan ukuran file di bawah 300 KB.

**CV:** letakkan file PDF di `assets/documents/CV-Raihan-Fatahillah.pdf`. Tombol "Download CV" akan langsung mengarah ke file tersebut.

**Nomor WhatsApp:** gunakan format `62` diikuti nomor tanpa angka 0 di depan, misalnya `6281573052750`, pada link `https://wa.me/...`.

## Menjalankan di VS Code

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Buka VS Code, lalu pilih **File > Open Folder** dan pilih folder `portfolio`.
3. Install extension **Live Server** (penulis: Ritwick Dey) melalui menu Extensions (`Ctrl+Shift+X` atau `Cmd+Shift+X`).
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
5. Browser akan terbuka otomatis di alamat seperti `http://127.0.0.1:5500`. Setiap perubahan file akan langsung terlihat setelah disimpan.

Font dan ikon dimuat dari internet (Google Fonts dan Font Awesome), jadi pastikan komputer terhubung ke internet.

## Deploy ke Vercel

Website ini adalah static site, jadi tidak memerlukan backend atau konfigurasi server. Ada dua cara.

### Cara 1: Melalui GitHub (disarankan)

1. Buat akun di [github.com](https://github.com) jika belum punya.
2. Buat repository baru, misalnya `portfolio`, lalu upload semua isi folder `portfolio`. Atau gunakan perintah berikut di terminal dalam folder project:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```

   Ganti `USERNAME` dengan username GitHub Anda.

3. Buat akun di [vercel.com](https://vercel.com), lalu pilih **Sign up with GitHub**.
4. Di dashboard Vercel, klik **Add New > Project**.
5. Pilih repository `portfolio`, lalu klik **Import**.
6. Pada bagian konfigurasi:
   - **Framework Preset:** pilih **Other**
   - **Build Command:** kosongkan
   - **Output Directory:** kosongkan (atau isi `.`)
7. Klik **Deploy**. Setelah beberapa detik, Vercel memberikan link seperti `https://portfolio-xxxx.vercel.app`.

Setiap kali Anda melakukan `git push` ke branch `main`, Vercel akan otomatis memperbarui website.

### Cara 2: Melalui Vercel CLI

```bash
npm install -g vercel
cd portfolio
vercel
```

Ikuti pertanyaan di terminal. Pilih **Other** untuk framework dan biarkan pengaturan lainnya default. Untuk versi production, jalankan `vercel --prod`.

## Catatan Contact Form

Form saat ini hanya memvalidasi isian di browser. Pesan belum benar-benar terkirim karena website ini tidak memiliki backend. Untuk mengirim pesan sungguhan, pilih salah satu layanan berikut:

- **Formspree** (formspree.io): ubah atribut `action` pada form menjadi endpoint Formspree Anda, lalu hapus `event.preventDefault()` pada bagian submit, atau kirim data lewat `fetch`.
- **EmailJS** (emailjs.com): kirim pesan langsung dari JavaScript menggunakan SDK mereka.
- **Google Apps Script**: buat Web App sebagai penerima data dari form.

## Catatan Konten

- Project dengan label "Contoh" dan link GitHub/email adalah data dummy. Ganti dengan data asli Anda.
- Pastikan setiap prestasi, sertifikasi, dan pengalaman yang ditampilkan memang benar-benar Anda miliki.

## Lisensi

Bebas digunakan dan dimodifikasi untuk keperluan pribadi dan pembelajaran.
