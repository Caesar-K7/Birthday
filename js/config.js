// ===== EDIT DI SINI SAJA =====
const birthdayConfig = {
  recipientName: "Ima",
  senderName: "Pandu",
  sunFace: "assets/images/sun-face.png", // PNG transparan, wajah di tengah
  birthdayMessage: `Happy Birthday!

Selamat sugeng ambal warsa happy HBD birthday ultah tahun yang ke 18 kali im,

Semoga kamu sehat terus, dilancarin rezekinya, sukses dunia akhirat, baik baik selalu disana, jadi miliyarder (kayak orangtua kok an yah)

Although banyak kejadian yang nggak ngenakin dihidup ini, kamu selalu mau senyum sama orang lain dan itu nggak gampang

Dan itu jadi salah satu alasan kenapa aku buat ini`,
  closingLine: "Happy Birthday, Ima!",
  finalMessage:
    "You deserve all the happiness in this universe. Never stop shining, wahai penguasa matahari!",
};

// Hanya SATU lagu, tidak bisa diganti pengunjung.
const birthdaySong = {
  title: "Magnolia",
  artist: "magnolia celebration",
  cover: "assets/images/gambar.jpg",
  audio: "assets/music/Magnolia.mp3",
  spotifyUrl: "https://open.spotify.com/intl-id/track/3JkDuxcnIzBUngCk6peKZi?flow_ctx=41f806f4-fbca-4dad-815b-0150ac530162%3A1797103785&ubi=CAIQ8%2FT+06Y0GiQ0MmE3MjgzMy02MzE2LTQ2YTQtODNkNC02ZDlhYjM5NGJhNDQiJDY1NGZmMmQzLWEzYTgtNGQ5ZS05ZTFhLWY1NjU2MmQ0YmNlMTokNjU0ZmYyZDMtYTNhOC00ZDllLTllMWEtZjU2NTYyZDRiY2UxQhB1c2VyX2ludGVyYWN0aW9uSiRjMTUxMWFhMC03NTc2LTQ5YmQtODUyZS1lMjlmOTJhZWYwZjlQAA%3D%3D&creation_point=https%3A%2F%2Fopen.spotify.com%2Fintl-id%2Fartist%2F1J9Cwl0fi08hCsz0r6o1Mg&autoplay_ok=1",
};

// Penerima harapan. Kosongkan endpoint = harapan tidak dikirim ke mana-mana.
// Web3Forms : endpoint "https://api.web3forms.com/submit" + accessKey dari web3forms.com
// Formspree : endpoint "https://formspree.io/f/XXXXXXXX", accessKey dikosongkan
const wishConfig = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "37e7421c-9dca-41a0-93c9-635f591e65d9",
};
