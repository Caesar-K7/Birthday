(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = birthdayConfig;

  /* ---- personalization ---- */
  $$(".rname").forEach((e) => (e.textContent = C.recipientName));
  $("#from").textContent = "— " + C.senderName;
  $("#finalMsg").textContent = C.finalMessage;
  const faceImg = $("#sunFace");
  faceImg.onload = () => faceImg.classList.add("ok");
  faceImg.src = C.sunFace;

  /* ---- loader ---- */
  window.addEventListener("load", () =>
    setTimeout(() => $("#loader").classList.add("done"), reduced ? 200 : 2200),
  );

  /* ---- world generation ---- */
  const hill = (n) => 30 + Math.random() * 60 + n; // helper
  for (let i = 0; i < 6; i++) {
    const c = document.createElement("div");
    c.className = "cloud";
    const w = rnd(90, 170);
    Object.assign(c.style, {
      width: w + "px",
      height: w * 0.3 + "px",
      top: rnd(8, 45) + "%",
      left: rnd(-30, 0) + "%",
      animationDuration: rnd(50, 110) + "s",
      animationDelay: -rnd(0, 80) + "s",
    });
    $("#clouds").appendChild(c);
  }
  ["🦋", "🦋", "🦋"].forEach((b, i) => {
    const e = document.createElement("span");
    e.className = "butterfly";
    e.textContent = b;
    Object.assign(e.style, {
      top: 40 + i * 12 + "%",
      left: i * 10 + "%",
      animationDuration: 12 + i * 4 + "s",
      animationDelay: -i * 3 + "s",
    });
    $("#butterflies").appendChild(e);
  });
  const fl = ["🌸", "🌼", "🌷", "🌻", "🌺"];
  for (let i = 0; i < 16; i++) {
    const e = document.createElement("span");
    e.className = "flower";
    e.textContent = fl[i % fl.length];
    Object.assign(e.style, {
      left: rnd(2, 96) + "%",
      bottom: rnd(8, 55) + "%",
      animationDelay: -rnd(0, 4) + "s",
    });
    $(".flowers").appendChild(e);
  }
  for (let i = 0; i < 40; i++) {
    const e = document.createElement("i");
    e.className = "blade";
    Object.assign(e.style, {
      left: rnd(0, 99) + "%",
      height: rnd(16, 34) + "px",
      animationDelay: -rnd(0, 3) + "s",
    });
    $(".grass").appendChild(e);
  }
  function sparkleIn(box, n) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      s.textContent = "✦";
      Object.assign(s.style, {
        left: rnd(0, 98) + "%",
        top: rnd(0, 90) + "%",
        fontSize: rnd(10, 22) + "px",
        animationDelay: -rnd(0, 3) + "s",
      });
      box.appendChild(s);
    }
  }
  sparkleIn($("#sparkles-hero"), 18);
  for (let i = 0; i < 60; i++) {
    const s = document.createElement("i");
    s.className = "star";
    Object.assign(s.style, {
      left: rnd(0, 100) + "%",
      top: rnd(0, 80) + "%",
      animationDelay: rnd(0, 3) + "s",
    });
    $("#stars").appendChild(s);
  }

  /* ---- confetti ---- */
  const cv = $("#confetti"),
    ctx = cv.getContext("2d");
  let parts = [],
    running = false;
  const fit = () => {
    cv.width = innerWidth;
    cv.height = innerHeight;
  };
  fit();
  addEventListener("resize", fit);
  const cols = ["#FFD93D", "#FF9F45", "#87CEEB", "#FFB6C1", "#A8D672", "#fff"];
  function confetti(n = 120) {
    if (reduced) n = 20;
    for (let i = 0; i < n; i++)
      parts.push({
        x: rnd(0, cv.width),
        y: rnd(-cv.height * 0.3, 0),
        vx: rnd(-2, 2),
        vy: rnd(2, 6),
        s: rnd(6, 12),
        r: rnd(0, 6),
        vr: rnd(-0.2, 0.2),
        c: cols[(Math.random() * cols.length) | 0],
      });
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }
  function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter((p) => p.y < cv.height + 20);
    parts.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    });
    if (parts.length) requestAnimationFrame(tick);
    else {
      running = false;
      ctx.clearRect(0, 0, cv.width, cv.height);
    }
  }

  /* ---- sun interactions ---- */
  const sun = $("#sunWrap");
  function bounce(happy) {
    sun.classList.remove("bounce");
    void sun.offsetWidth;
    sun.classList.add("bounce");
    if (happy) {
      sun.classList.add("happy");
      setTimeout(() => sun.classList.remove("happy"), 2500);
    }
  }
  sun.addEventListener("click", () => bounce(true));
  $("#openSurprise").addEventListener("click", () => {
    confetti();
    bounce(true);
    setTimeout(
      () =>
        $("#message").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }),
      900,
    );
  });

  /* ---- envelope ---- */
  const env = $("#envelope");
  let opened = false;
  function openEnv() {
    if (opened) return;
    opened = true;
    env.classList.add("open");
    $("#envHint").style.visibility = "hidden";
    sparkleIn($("#sparkles-letter"), 14);
    const full = C.birthdayMessage.trim();
    const el = $("#typed");
    setTimeout(() => {
      let i = 0;
      const step = () => {
        el.textContent = full.slice(0, (i += reduced ? full.length : 2));
        env.style.setProperty("--lh", $(".letter").scrollHeight - 200 + "px");
        if (i < full.length) setTimeout(step, 35);
        else {
          el.textContent = full + "\n\n" + C.closingLine;
          $(".from").classList.add("show");
          env.style.setProperty("--lh", $(".letter").scrollHeight - 200 + "px");
        }
      };
      step();
    }, 900);
  }
  env.addEventListener("click", openEnv);
  env.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnv();
    }
  });

  /* ---- cake ---- */
  const candleBox = $("#candles"),
    ccols = ["#ff6b6b", "#4dabf7", "#ffd43b", "#51cf66", "#cc5de8"];
  ccols.forEach((c) => {
    const d = document.createElement("div");
    d.className = "candle";
    d.style.background = `repeating-linear-gradient(45deg,${c} 0 6px,#fff 6px 12px)`;
    d.innerHTML = '<i class="flame"></i>';
    candleBox.appendChild(d);
  });
  const candles = $$(".candle"),
    wish = $("#wishText");
  $("#lightBtn").addEventListener("click", function () {
    this.hidden = true;
    wish.textContent = "";
    candles.forEach((c, i) =>
      setTimeout(() => c.classList.add("lit"), i * 400),
    );
    setTimeout(
      () => {
        wish.textContent = "Make a Wish! ✨";
        $("#wishBox").hidden = false;
        $("#blowBtn").hidden = false;
      },
      candles.length * 400 + 200,
    );
  });
  $("#wishTo").textContent = C.senderName;
  $("#wishInput").addEventListener("input", (e) => {
    $("#wishCount").textContent = e.target.value.length;
  });
  async function sendWish(text) {
    if (typeof wishConfig === "undefined" || !wishConfig.endpoint) return;
    try {
      const r = await fetch(wishConfig.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: wishConfig.accessKey || undefined,
          subject: "Harapan ulang tahun dari " + C.recipientName,
          from_name: C.recipientName,
          wish: text,
          message: text,
          sent_at: new Date().toISOString(),
        }),
      });
      if (!r.ok) console.warn("Wish not sent:", r.status);
    } catch (err) {
      console.warn("Wish not sent:", err);
    }
  }
  $("#blowBtn").addEventListener("click", function () {
    const input = $("#wishInput"),
      text = input.value.trim();
    if (!text) {
      wish.textContent = "Tulis harapanmu dulu ya ✨";
      input.focus();
      return;
    }
    sendWish(text);
    $("#wishBox").hidden = true;
    this.hidden = true;
    wish.textContent = "";
    candles.forEach((c, i) =>
      setTimeout(() => {
        c.classList.remove("lit");
        const s = document.createElement("i");
        s.className = "smoke";
        c.appendChild(s);
        setTimeout(() => s.remove(), 1700);
      }, i * 300),
    );
    setTimeout(
      () => {
        confetti(160);
        $("#cake").classList.add("shake");
        wish.textContent = "Your wish is on its way! 🌟";
        setTimeout(() => {
          $("#cake").classList.remove("shake");
          $("#lightBtn").textContent = "Light the Candles Again";
          $("#wishInput").value = "";
          $("#wishCount").textContent = "0";
          $("#lightBtn").hidden = false;
        }, 1500);
      },
      candles.length * 300 + 300,
    );
  });

  /* ---- surprise ---- */
  let done = false;
  $("#surBtn").addEventListener("click", function () {
    if (done) return;
    done = true;
    this.hidden = true;
    $("#surprise").classList.add("night");
    $("#surTitle").textContent = "Look up... ✨";
    sparkleIn($("#stars"), 20);
    setTimeout(() => {
      $("#final").classList.add("show");
      confetti(150);
      hearts();
    }, 1800);
  });
  function hearts() {
    // anak ayam melompat-lompat
    const box = $("#hearts");
    let n = 0;
    const total = reduced ? 4 : 12;
    const t = setInterval(() => {
      const c = document.createElement("span");
      c.className = "chick";
      const fromLeft = n % 2 === 0,
        dur = rnd(7, 11);
      c.style.cssText = `bottom:${rnd(2, 14)}%;font-size:${rnd(30, 46)}px;animation-duration:${dur}s;animation-name:${fromLeft ? "walkR" : "walkL"}`;
      const i = document.createElement("i");
      i.textContent = "🐥";
      i.style.animationDelay = -rnd(0, 0.5) + "s";
      i.style.animationDuration = rnd(0.4, 0.65) + "s";
      if (!fromLeft) c.style.transform = "scaleX(-1)";
      c.appendChild(i);
      box.appendChild(c);
      setTimeout(() => c.remove(), dur * 1000 + 200);
      if (++n >= total) clearInterval(t);
    }, 700);
  }

  /* ---- nav ---- */
  const burger = $("#burger"),
    menu = $("#menu");
  burger.addEventListener("click", () => {
    const o = menu.classList.toggle("open");
    burger.classList.toggle("open", o);
    burger.setAttribute("aria-expanded", o);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      burger.classList.remove("open");
    }
  });
  const links = $$("#menu a");
  const secObs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          links.forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + e.target.id,
            ),
          );
      }),
    { threshold: 0.5 },
  );
  $$("header.section, section.section").forEach((s) => secObs.observe(s));
  const revObs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revObs.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  $$(".reveal").forEach((s) => revObs.observe(s));
})();
addEventListener("resize", () => {
  const env = document.getElementById("envelope"),
    l = document.querySelector(".letter");
  if (env && env.classList.contains("open"))
    env.style.setProperty("--lh", l.scrollHeight - 200 + "px");
});
