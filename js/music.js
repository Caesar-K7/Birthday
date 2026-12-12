// Single-song player (main card + mini player). No playlist, no next/prev.
(function () {
  const $ = (id) => document.getElementById(id);
  const audio = new Audio();
  audio.preload = "metadata";
  audio.src = birthdaySong.audio;
  audio.volume = 0.8;
  let seeking = false, userControlled = false;

  const fmt = (s) => (isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00");

  $("songTitle").textContent = birthdaySong.title;
  $("songArtist").textContent = birthdaySong.artist;
  $("spotifyBtn").href = birthdaySong.spotifyUrl;

  const img = new Image();
  img.onload = () => { const c = $("cover"); c.style.backgroundImage = `url("${birthdaySong.cover}")`; c.classList.add("has-img"); };
  img.src = birthdaySong.cover;

  function setPlaying(on) {
    document.body.classList.toggle("playing", on);
    $("playBtn").textContent = on ? "❚❚" : "▶";
    $("playBtn").setAttribute("aria-label", on ? "Pause" : "Play");
  }
  function toggle() {
    if (audio.paused) {
      audio.play().catch(() => { $("audioErr").hidden = false; setPlaying(false); });
    } else audio.pause();
  }
  $("playBtn").addEventListener("click", () => { userControlled = true; toggle(); });
  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("ended", () => { setPlaying(false); audio.currentTime = 0; $("seek").value = 0; $("cur").textContent = "0:00"; });
  audio.addEventListener("loadedmetadata", () => { $("dur").textContent = fmt(audio.duration); });
  audio.addEventListener("error", () => { $("audioErr").hidden = false; });
  audio.addEventListener("timeupdate", () => {
    if (seeking || !audio.duration) return;
    $("seek").value = (audio.currentTime / audio.duration) * 100;
    $("cur").textContent = fmt(audio.currentTime);
  });
  $("seek").addEventListener("input", (e) => {
    seeking = true;
    if (audio.duration) { $("cur").textContent = fmt((e.target.value / 100) * audio.duration); }
  });
  $("seek").addEventListener("change", (e) => {
    if (audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration;
    seeking = false;
  });
  $("vol").addEventListener("input", (e) => { audio.volume = +e.target.value; });

  // Autoplay: coba langsung; jika diblokir browser, mulai di sentuhan/klik pertama.
  const events = ["pointerdown", "touchend", "click", "keydown"];
  function stopWaiting() { events.forEach((ev) => document.removeEventListener(ev, firstInteraction, true)); }
  function firstInteraction(e) {
    if (e.target.closest && e.target.closest("#playBtn, #seek, #vol")) { stopWaiting(); return; }
    stopWaiting();
    if (!userControlled && audio.paused) audio.play().catch(() => {});
  }
  audio.play().then(stopWaiting).catch(() => {
    events.forEach((ev) => document.addEventListener(ev, firstInteraction, true));
  });
})();