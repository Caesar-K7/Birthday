# Birthday Sunshine ☀️
Jalankan dengan **VS Code Live Server** (klik kanan `index.html` → Open with Live Server).

## Personalisasi (cukup edit `js/config.js`)
- `recipientName`, `senderName`, `birthdayMessage`, `closingLine`, `finalMessage`
- `sunFace`: taruh PNG wajah transparan (crop bulat/oval, wajah di tengah) di `assets/images/sun-face.png`. Jika belum ada, tampil wajah kartun placeholder.
- `birthdaySong`: judul, artis, cover (`assets/images/album-cover.jpg`), MP3 (`assets/music/birthday-song.mp3`), dan `spotifyUrl` (link track Spotify asli).

Tips foto: hapus background foto (mis. remove.bg), simpan sebagai PNG persegi dengan wajah di tengah.
Musik tidak autoplay; hanya satu lagu, tanpa next/prev/playlist.

## Menerima harapan dari input kue
Website ini statis, jadi untuk menerima harapan perlu layanan form (tanpa database sendiri):
1. Daftar gratis di **web3forms.com** (harapan masuk ke email kamu), ambil Access Key.
2. Isi di `js/config.js`:
   `wishConfig = { endpoint: "https://api.web3forms.com/submit", accessKey: "KEY_KAMU" }`
Alternatif: Formspree (`endpoint: "https://formspree.io/f/XXXX"`, accessKey kosong).
Jika endpoint kosong, harapan tidak dikirim ke mana pun.
