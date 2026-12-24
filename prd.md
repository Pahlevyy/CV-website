# Product Requirements Document (PRD): Personal CV & Portfolio Landing Page

## 1. Ringkasan Proyek
* **Nama Proyek:** Personal CV & Portfolio Landing Page
* **Tujuan:** Membangun website profil profesional satu halaman (*single-page*) yang bersih, modern, responsif, dan cepat untuk menampilkan identitas diri, pengalaman kerja, keahlian, portofolio proyek, serta memudahkan rekruter atau klien untuk menghubungi dan mengunduh CV.
* **Target Audiens:** HRD, Recruiter, Hiring Manager, dan calon klien proyek.

## 2. Tech Stack & Arsitektur
* **Struktur Kode:** Semantic HTML5, CSS3 (Tailwind CSS via CDN agar ringan dan mudah dikustomisasi), dan Vanilla JavaScript (untuk interaksi menu mobile, *smooth scroll*, serta tombol salin kontak/aksi).
* **Struktur Folder:**
  * `index.html` (Halaman utama)
  * `assets/` (Folder untuk foto profil, gambar proyek, dan file `CV.pdf` yang dapat diunduh)
* **Responsivitas:** *Mobile-first design* (tampilan rapi di smartphone, tablet, maupun desktop).

## 3. Gaya Desain & UI/UX
* **Tema Visual:** Minimalis, modern, dan elegan dengan pendekatan *Dark Mode* (*sleek dark layout* dengan kontras yang nyaman di mata dan *whitespace* yang lega).
* **Palet Warna:**
  * Latar Belakang Utama: Hitam arang gelap (`#090D16` atau `#0B0F19`) untuk latar utama, dan Slate gelap (`#111827` / `#1E293B`) untuk kartu (*cards*) serta pemisah antar bagian.
  * Garis Pembatas (Border): Abu-abu gelap tipis (`#1E293B` atau `#334155`) agar elemen kartu terlihat tegas tanpa terasa berat.
  * Teks Utama: Putih lembut (`#F8FAFC`) untuk judul/teks utama, dan Abu-abu terang (`#94A3B8`) untuk deskripsi/teks sekunder agar tidak menyilaukan.
  * Warna Aksen (Tombol & Highlight): Biru elektrik (`#3B82F6`) dengan efek *hover* (`#2563EB`) serta aksen *subtle glow* halus pada elemen interaktif.
* **Tipografi:** Font sans-serif modern menggunakan Google Fonts (`Plus Jakarta Sans` atau `Inter`), dengan hierarki ketebalan yang jelas agar mudah dibaca di latar gelap.
* **Interaksi:** *Smooth scrolling* antar menu navigasi, efek *hover* halus (perubahan warna border atau elevasi ringan pada kartu proyek), serta media query `@media print` agar otomatis berubah menjadi latar putih dan teks hitam saat dicetak atau disimpan ke PDF.

## 4. Struktur Halaman & Konten (Sections)

### A. Navbar (Sticky Top)
* **Kiri:** Nama lengkap atau inisial logo (`[Nama Kamu]`).
* **Kanan:** Tautan navigasi cepat (`Tentang`, `Pengalaman`, `Proyek`, `Keahlian`, `Kontak`) + menu *hamburger* untuk tampilan mobile.

### B. Hero Section
* **Konten Utama:**
  * Badge status ketersediaan (contoh: `Open to Work` atau `Available for Projects`).
  * Headline utama: Nama Lengkap (`[Nama Lengkap Kamu]`).
  * Sub-headline: Jabatan / Peran Utama (`[Contoh: Frontend Developer / UI/UX Designer / Data Analyst]`).
  * Ringkasan singkat 2 kalimat tentang nilai tambah dan fokus keahlianmu.
* **Call to Action (CTA):**
  * Tombol Utama: **Download CV** (mengarah ke `assets/CV.pdf`).
  * Tombol Sekunder: **Hubungi Saya** (scroll ke bagian Kontak atau membuka email).
* **Visual:** Foto profil profesional berbentuk lingkaran atau *rounded square* dengan bingkai rapi.

### C. Tentang Saya (About Me)
* Paragraf singkat (3–4 kalimat) mengenai latar belakang, pendekatan kerja, dan pencapaian utama secara ringkas.
* 3 poin sorotan angka (*key metrics*), misalnya: `[X]+ Tahun Pengalaman`, `[Y]+ Proyek Selesai`, `[Z] Sertifikasi`.

### D. Pengalaman Kerja & Pendidikan (Experience & Education)
* Menggunakan tata letak *vertical timeline* yang rapi.
* **Pengalaman Kerja:**
  * `[Posisi / Jabatan]` — `[Nama Perusahaan]` (`[Bulan Tahun Mulai – Bulan Tahun Selesai]`)
  * 2–3 poin pencapaian atau tanggung jawab utama dengan hasil yang terukur.
  * *(Duplikasi blok ini untuk pengalaman sebelumnya)*
* **Pendidikan:**
  * `[Gelar & Jurusan]` — `[Nama Universitas/Institusi]` (`[Tahun Lulus]`)

### E. Proyek Pilihan (Featured Projects)
* Grid 2 atau 3 kolom berisi kartu proyek (*project cards*).
* Setiap kartu memuat:
  * Thumbnail/preview gambar proyek (gunakan *placeholder* rapi jika gambar belum tersedia).
  * Judul Proyek & Deskripsi singkat (1–2 kalimat tentang masalah yang diselesaikan).
  * Tag teknologi/alat yang digunakan (contoh: `React`, `Figma`, `Python`).
  * Tautan: `Live Demo` dan/atau `Source Code` (GitHub).

### F. Keahlian (Skills)
* Dikelompokkan berdasarkan kategori agar mudah dipindai oleh rekruter:
  * **Hard Skills / Teknis:** `[Contoh: HTML/CSS, JavaScript, SQL, Excel, Figma]`
  * **Tools & Software:** `[Contoh: Git, VS Code, Notion, Google Analytics]`
  * **Soft Skills:** `[Contoh: Komunikasi Tim, Problem Solving, Manajemen Waktu]`

### G. Kontak & Footer
* Ajakan singkat untuk berdiskusi atau bekerja sama.
* Daftar tautan kontak langsung dengan ikon bersih:
  * Email (`[emailkamu@domain.com]`) dengan tombol salin email (*copy to clipboard*).
  * LinkedIn (`[URL LinkedIn]`)
  * GitHub / Portofolio lain (`[URL GitHub/Behance/Dribbble]`)
  * WhatsApp / Telepon (opsional).
* Copyright sederhana di bagian paling bawah.

## 5. Kriteria Keberhasilan (Acceptance Criteria)
1. Semua bagian dari Navbar hingga Footer terstruktur rapi dan bebas dari elemen yang saling bertumpuk di layar mobile maupun desktop.
2. Seluruh tautan navigasi berfungsi mulus (*smooth scroll*).
3. Tidak ada error pada console browser dan gambar memiliki atribut `alt` yang jelas.
4. Kode mudah dibaca, terorganisir, dan diberi komentar per bagian agar mudah diedit secara manual.