# Dcode

Dcode adalah code playground untuk HTML, CSS, dan JavaScript dengan live preview. Semuanya berjalan di browser, tanpa server, database, atau akun.

## Fitur
- Editor CodeMirror 6 dengan tab HTML/CSS/JS, nomor baris, auto-close, dan word wrap
- Live preview di iframe sandbox, tombol Run, dan Auto-Run (debounce 400ms)
- Console untuk `log`, `info`, `warn`, `error`, dan error yang tidak tertangkap
- Share lewat link terkompresi, Download `index.html`, dan Reset
- Auto-save, mode gelap/terang, split pane (desktop), tab Editor/Preview (HP dan tablet)

## Kelebihan
- Gratis, ringan, dan bisa di-hosting statis
- Kode tersimpan di browser sendiri, tidak dikirim ke server Dcode
- Hasil unduhan berupa satu file yang mudah dibagikan

## Kelemahan
- Hanya satu proyek tersimpan. Membuka link share **menimpa** kode tersimpan, jadi unduh dulu pekerjaan penting.
- Tidak ada akun, sinkronisasi antar perangkat, atau kolaborasi real-time
- Link share memuat seluruh kode: bisa sangat panjang, bisa dibaca siapa saja yang memilikinya, dan bisa tercatat di log hosting. Jangan taruh rahasia.
- Tidak mendukung npm, TypeScript, JSX, atau preprocessor CSS
- `localStorage` dan cookie tidak bisa dipakai di dalam preview karena sandbox
- Loop tak berujung dapat membekukan tab. Matikan Auto-Run sebelum menulis loop berisiko.
- JS dibungkus `try/catch`, sehingga `let`/`const` tidak bisa diakses dari atribut seperti `onclick`
- Nomor baris pada pesan error mengacu ke dokumen gabungan, bukan tab JS
- Belum PWA, jadi halaman belum dijamin bisa dibuka offline

## Instalasi
Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev      # mode pengembangan
npm run build    # hasil di folder dist/
npm run preview  # cek hasil build
```

Jika memulai dari proyek kosong:

```bash
npm install react@18 react-dom@18 @uiw/react-codemirror @codemirror/lang-html @codemirror/lang-css @codemirror/lang-javascript @codemirror/theme-one-dark @codemirror/view lucide-react@0.460 lz-string
npm install -D vite@6 @vitejs/plugin-react@4 tailwindcss@3 postcss autoprefixer
```

## Cara penggunaan
1. Pilih tab HTML, CSS, atau JS lalu tulis kode.
2. Lihat hasilnya di Preview, atau tekan **Run** jika Auto-Run mati.
3. Buka Console untuk melihat output dan error.
4. Tekan **Share** untuk menyalin link, atau **Download HTML** untuk menyimpan file.
5. Geser garis pemisah untuk mengatur lebar panel (desktop).

## Deploy
- **GitHub Pages:** push ke branch `main`, lalu di Settings > Pages pilih Source: **GitHub Actions**.
- **Cloudflare Pages / Vercel:** impor repo, preset Vite, build `npm run build`, output `dist`.
