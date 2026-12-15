/* Shared content and behaviour for all three design iterations.
   Each design page supplies its own look (CSS, ornaments, opening scene)
   and a window.THEME object; this file fills in the wording and wiring. */

const INVITE = {
  groom: "Mohammed",
  bride: "Fatema",
  displayName: "Fatema & Mohammed",
  groomLine: "Son of Mrs Tasneem Juzer Ghia",
  brideLine: "Daughter of Mrs Shirin Abbas Patrawala",
  place: "Nashik",
  hashtag: "#mf",
  arabic: "الْحَمْدُ لِلَّهِ وَالشُّكْرُ لِلَّهِ",
  blessing: "By the grace of Allah Ta’ala, Vasila-e-Panjatan Paak (A.S)",
  dua: "Dua Mubarak of His Holiness Syedna Aali Qadr Mufaddal Saifuddin (T.U.S)",
  invite: "We warmly invite you and your family to join us in celebrating the wedding of",
  coverDate: "Saturday, 10th April 2027",
  save: { weekday: "Saturday", day: "10", monthYear: "April · 2027" },
  countdownTo: "2027-04-10T13:00:00+05:30",
  countdownCaption: "Saturday, 10 April 2027 · Nashik",
  closing: "Your presence will add so much joy to our celebration",
  compliments: "Ammar Abbas Patrawala",
  photo: "/couple.jpg",
  song: "/wedding-song.mp3",
  days: [
    {
      label: "Day One",
      date: ["Friday", "9", "th", "April 2027"],
      events: [
        { title: "Katho Mamero", time: "9:00 A.M. onwards", venue: "Maruti Wafers, Tapovan Road, Nashik", cal: "20270409T033000Z/20270409T063000Z" },
        { title: "Dinner Night Party", time: "7:00 P.M. onwards", venue: "Burhani Hall, Kutbi Masjid, Nashik", cal: "20270409T133000Z/20270409T163000Z" },
      ],
    },
    {
      label: "Day Two",
      date: ["Saturday", "10", "th", "April 2027"],
      events: [
        { title: "Khushi Nee Darees", time: "1:00 P.M. onwards", venue: "Burhani Hall, Kutbi Masjid, Nashik", cal: "20270410T073000Z/20270410T103000Z" },
        { title: "Shehergasht Pannat Jaman", time: "7:00 P.M. onwards", venue: "Zakawi Hall, Nashik", cal: "20270410T133000Z/20270410T163000Z" },
      ],
    },
  ],
};

const ICON = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.3"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2" stroke-linecap="round"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 7.5v9l8-4.5-8-4.5Z"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5a2.5 2.5 0 1 1-2-2.45V6.8l10-2v8.15a2.5 2.5 0 1 1-2-2.45V7.2l-6 1.2v9.1Z"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18" stroke-linecap="round"/></svg>',
};

function mapsUrl(venue) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(venue);
}
function calUrl(e) {
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(e.title + " · " + INVITE.displayName) + "&dates=" + e.cal +
    "&location=" + encodeURIComponent(e.venue);
}

function rule() {
  return `<div class="rule r" aria-hidden="true">${(window.THEME && THEME.rule) || "<i></i><b></b><i></i>"}</div>`;
}

function renderContent() {
  const I = INVITE;
  const T = window.THEME || {};
  const days = I.days.map((d) => `
    <div class="day">
      <p class="eyebrow r">${d.label}</p>
      <p class="date-pill r">${d.date[0]}, ${d.date[1]}<sup>${d.date[2]}</sup> ${d.date[3]}</p>
      <div class="events">
        ${d.events.map((e, i) => `
          <article class="event r ${i % 2 ? "from-right" : "from-left"}">
            ${T.cardTop || ""}
            <h3 class="script">${e.title}</h3>
            <p class="label time">${ICON.clock} ${e.time}</p>
            <p class="serif venue">${e.venue}</p>
            <div class="actions">
              <a class="btn primary" href="${mapsUrl(e.venue)}" target="_blank" rel="noreferrer">${ICON.pin} Directions</a>
              <a class="btn ghost" href="${calUrl(e)}" target="_blank" rel="noreferrer">${ICON.cal} Save date</a>
            </div>
          </article>`).join("")}
      </div>
    </div>`).join("");

  document.getElementById("content").innerHTML = `
    <section class="sec cover">
      ${T.coverTop || ""}
      <p class="arabic r">${I.arabic}</p>
      <p class="label r spaced">The</p>
      <p class="script huge r">Wedding</p>
      <p class="label r spaced">Celebrations</p>
      ${rule()}
      <h1 class="names">
        <span class="label r">${I.bride.toUpperCase()}</span>
        <span class="script amp r">and</span>
        <span class="label r">${I.groom.toUpperCase()}</span>
      </h1>
      <p class="label small r">${I.coverDate}</p>
      <p class="serif place r">${I.place}</p>
    </section>

    <section class="sec blessing">
      <p class="label small r">${I.blessing}</p>
      <p class="serif soft r">${I.dua}</p>
      <p class="serif invite r">${I.invite}</p>
      <p class="script person r">${I.bride}</p>
      <p class="serif soft parent r">${I.brideLine}</p>
      <p class="script amp r">and</p>
      <p class="script person r">${I.groom}</p>
      <p class="serif soft parent r">${I.groomLine}</p>
    </section>

    <section class="sec save">
      <p class="eyebrow r">Save the date</p>
      <div class="save-box r">
        <p class="label wide">${I.save.weekday.toUpperCase()}</p>
        <p class="day-num">${I.save.day}</p>
        <p class="label">${I.save.monthYear}</p>
      </div>
      <p class="serif soft r">${I.place}</p>
    </section>

    <section class="sec countdown">
      <p class="eyebrow r">Counting down</p>
      <h2 class="label heading r">Until we say “I do”</h2>
      ${rule()}
      <div class="count r" id="count">
        ${["Days", "Hours", "Minutes", "Seconds"].map((u) => `<div class="tile"><span class="n" data-u="${u}">00</span><span class="u">${u}</span></div>`).join("")}
      </div>
      <p class="serif soft r">${I.countdownCaption}</p>
    </section>

    <section class="sec celebrations">
      <p class="eyebrow r">The celebrations</p>
      <h2 class="label heading r">At a glance</h2>
      ${rule()}
      ${days}
    </section>

    <section class="sec moments">
      <p class="eyebrow r">Our moments</p>
      <h2 class="label heading r">Before the big day</h2>
      ${rule()}
      <button class="photo r" type="button" id="photo-btn" aria-label="View photo larger">
        <img src="${I.photo}" alt="Fatema and Mohammed">
        <span class="script">${I.displayName}</span>
      </button>
    </section>

    <section class="sec closing">
      <p class="serif closing-line r">${I.closing}</p>
      <p class="script person r">${I.displayName}</p>
      <p class="label small r">${I.hashtag}</p>
      <p class="eyebrow r gap">Best compliments</p>
      <p class="script mid r">${I.compliments}</p>
      <p class="credit r">This card is designed and created by<span>Husaini IT Services</span></p>
    </section>`;
}

function startCountdown() {
  const target = new Date(INVITE.countdownTo).getTime();
  const cells = {};
  document.querySelectorAll("#count .n").forEach((n) => (cells[n.dataset.u] = n));
  const tick = () => {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const v = { Days: Math.floor(s / 86400), Hours: Math.floor(s / 3600) % 24, Minutes: Math.floor(s / 60) % 60, Seconds: s % 60 };
    for (const k in v) cells[k].textContent = String(v[k]).padStart(2, "0");
  };
  tick();
  setInterval(tick, 1000);
}

function startReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".sec").forEach((sec) => {
    sec.querySelectorAll(".r").forEach((el, i) => el.style.setProperty("--i", i));
  });
  document.querySelectorAll(".r").forEach((el) => io.observe(el));
}

function startDrift() {
  const box = document.getElementById("drift");
  const cfg = (window.THEME && THEME.drift) || { count: 7, colors: ["#fff"] };
  if (!box) return;
  for (let i = 0; i < cfg.count; i++) {
    if (cfg.images) {
      // Real petal photos, cut out
      const img = document.createElement("img");
      img.src = cfg.images[i % cfg.images.length];
      img.alt = "";
      img.className = "flake img";
      img.style.left = ((i + 0.5) * (100 / cfg.count)) + "%";
      img.style.width = (14 + ((i * 7) % 10)) + "px";
      img.style.animationDuration = (16 + ((i * 7) % 9)) + "s";
      img.style.animationDelay = (-((i * 5) % 17)) + "s";
      box.appendChild(img);
      continue;
    }
    const s = document.createElement("span");
    const size = 6 + ((i * 37) % 6);
    s.className = "flake " + (cfg.shape || "petal");
    s.style.left = ((i + 0.5) * (100 / cfg.count)) + "%";
    s.style.width = size + "px";
    s.style.height = (cfg.shape === "star" ? size : size * 1.35) + "px";
    s.style.setProperty("--c", cfg.colors[i % cfg.colors.length]);
    s.style.animationDuration = (16 + ((i * 7) % 9)) + "s";
    s.style.animationDelay = (-((i * 5) % 17)) + "s";
    box.appendChild(s);
  }
}

function wire() {
  const audio = document.getElementById("song");
  const music = document.getElementById("music");
  let want = false;
  const setBtn = (on) => {
    music.innerHTML = on ? `<span class="spin">${ICON.note}</span>` : ICON.play;
    music.setAttribute("aria-label", on ? "Pause music" : "Play music");
  };
  const play = () => {
    want = true;
    audio.volume = 0.9;
    audio.play().then(() => (want ? setBtn(true) : audio.pause())).catch(() => setBtn(false));
  };
  const stop = () => { want = false; audio.pause(); setBtn(false); };
  setBtn(false);
  music.addEventListener("click", () => (want || !audio.paused ? stop() : play()));

  const opening = document.getElementById("opening");
  const openers = document.querySelectorAll("[data-open]");
  const open = () => {
    if (document.body.classList.contains("is-opening")) return;
    play();
    document.body.classList.add("is-opening");
    setTimeout(() => {
      document.body.classList.remove("is-opening");
      document.body.classList.add("is-open");
      opening.remove();
      window.scrollTo(0, 0);
      startReveal();
      startAutoScroll();
    }, (window.THEME && THEME.openMs) || 2600);
  };
  openers.forEach((b) => b.addEventListener("click", open));

  const hint = document.getElementById("hint");
  const onScroll = () => hint.classList.toggle("gone", window.scrollY > 48);
  window.addEventListener("scroll", onScroll, { passive: true });
  hint.innerHTML = `Scroll to see more ${ICON.chev}`;
  hint.addEventListener("click", () => window.scrollBy({ top: innerHeight * 0.72, behavior: "smooth" }));

  const box = document.getElementById("lightbox");
  box.innerHTML = `<img src="${INVITE.photo}" alt="Fatema and Mohammed"><button type="button" aria-label="Close photo">${ICON.close}</button>`;
  document.getElementById("photo-btn").addEventListener("click", () => { box.hidden = false; document.body.style.overflow = "hidden"; });
  box.addEventListener("click", () => { box.hidden = true; document.body.style.overflow = ""; });

  // ?open skips the opening scene (handy for reviewing the inside).
  if (new URLSearchParams(location.search).has("open")) {
    opening.remove();
    document.body.classList.add("is-open");
    startReveal();
    startAutoScroll();
  }
}

/* Once the card is open, glide down the page on its own.
   Any touch, wheel, key or drag pauses it; it picks up again after a few quiet
   seconds, and stops for good at the end of the page. */
function startAutoScroll() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const SPEED = 60;          // pixels per second
  const START_DELAY = 1800;  // let the cover settle first
  const RESUME_AFTER = 3500; // quiet time before resuming
  let pos = window.scrollY, last = 0, pausedUntil = performance.now() + START_DELAY, done = false;
  const pause = () => { pausedUntil = performance.now() + RESUME_AFTER; };
  ["touchstart", "touchmove", "wheel", "keydown", "mousedown"].forEach((e) =>
    window.addEventListener(e, pause, { passive: true }));
  const lightbox = document.getElementById("lightbox");
  const step = (t) => {
    if (done) return;
    const dt = last ? Math.min(t - last, 100) / 1000 : 0; last = t;
    const max = document.documentElement.scrollHeight - innerHeight;
    // The guest moved the page themselves (scrollbar, hint button, links): follow them.
    if (Math.abs(window.scrollY - pos) > 3) { pos = window.scrollY; pause(); }
    if (t >= pausedUntil && lightbox.hidden && !document.hidden) {
      pos = Math.min(max, pos + SPEED * dt);
      window.scrollTo(0, pos);
      if (pos >= max - 1) { done = true; return; }
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

document.addEventListener("DOMContentLoaded", () => {
  renderContent();
  startCountdown();
  startDrift();
  wire();
});
