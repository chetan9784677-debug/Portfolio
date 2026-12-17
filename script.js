/* =========================================================
   Chetan Singh — Portfolio scripts
   ========================================================= */

/* ---- Fill in your contact details here. Empty ones are hidden. ---- */
const CONTACT = {
  email: "",      // e.g. "you@example.com"
  phone: "",      // e.g. "+91 98xxxxxxx"
  instagram: "",  // full URL
  linkedin: "",   // full URL
  behance: "",    // full URL
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Loader ---------- */
document.body.classList.add("loading");
let revealed = false;
function hideLoader() {
  if (revealed) return;
  revealed = true;
  $("#loader").classList.add("done");
  document.body.classList.remove("loading");
  document.body.classList.add("ready");
  startTyping();
}
window.addEventListener("load", () => setTimeout(hideLoader, 1400));
setTimeout(hideLoader, 4000); // never let a slow image/font keep the loader up

/* ---------- Typing effect ---------- */
function startTyping() {
  const words = ["Graphic Designer", "Brand Identity", "Social Media", "Packaging Design", "Print Media"];
  const el = $("#typed");
  let w = 0, i = 0, deleting = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, i);
    if (!deleting && i < word.length) i++;
    else if (deleting && i > 0) i--;
    else if (!deleting) { deleting = true; return setTimeout(tick, 1600); }
    else { deleting = false; w = (w + 1) % words.length; }
    setTimeout(tick, deleting ? 45 : 95);
  })();
}

/* ---------- Social posts (generated) ---------- */
const postGrid = $("#postGrid");
for (let n = 1; n <= 18; n++) {
  const f = document.createElement("figure");
  f.className = `post reveal pop d${n % 4}`;
  f.innerHTML = `<img src="assets/post-${String(n).padStart(2, "0")}.jpg" alt="Social media post design ${n}" loading="lazy" />`;
  f.addEventListener("dblclick", () => {
    f.classList.remove("liked"); void f.offsetWidth; f.classList.add("liked");
  });
  postGrid.appendChild(f);
}

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add("show");
    $$(".bar i", el).forEach((b) => (b.style.width = b.dataset.w + "%"));
    $$(".count", el).forEach(countUp);
    io.unobserve(el);
  });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
$$(".reveal, .sel-box, .skill").forEach((el) => io.observe(el));

function countUp(el) {
  const to = +el.dataset.to, dur = 1600, t0 = performance.now();
  (function step(t) {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

/* ---------- Nav: scrolled state, hide on scroll down, active link, progress ---------- */
const nav = $("#nav"), progress = $("#progress");
const sections = $$("section[id]");
const links = $$(".nav-links a");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = scrollY;
  nav.classList.toggle("scrolled", y > 60);
  nav.classList.toggle("hide", y > lastY && y > 400 && !$("#navLinks").classList.contains("open"));
  lastY = y;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${y / max})`;

  let current = "";
  sections.forEach((s) => { if (y >= s.offsetTop - innerHeight / 3) current = s.id; });
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}, { passive: true });

/* ---------- Mobile menu ---------- */
const burger = $("#burger"), navLinks = $("#navLinks");
burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
links.forEach((a) => a.addEventListener("click", () => {
  burger.classList.remove("open");
  navLinks.classList.remove("open");
}));

/* ---------- Custom cursor ---------- */
const dot = $("#cursorDot"), ring = $("#cursorRing");
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
window.addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
});
(function follow() {
  rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
  ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
  requestAnimationFrame(follow);
})();
document.addEventListener("mouseover", (e) => {
  ring.classList.toggle("hover", !!e.target.closest("a, button, .zoomable, .post, .logo-card, .palette span"));
});

/* ---------- Magnetic buttons ---------- */
$$(".magnetic").forEach((b) => {
  b.addEventListener("mousemove", (e) => {
    const r = b.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    b.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
  });
  b.addEventListener("mouseleave", () => (b.style.transform = ""));
});

/* ---------- 3D tilt on photo ---------- */
$$(".tilt").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${px * 14}deg) rotateX(${-py * 14}deg)`;
  });
  card.addEventListener("mouseleave", () => (card.style.transform = ""));
});

/* ---------- Hero particles ---------- */
(function particles() {
  const c = $("#particles"), ctx = c.getContext("2d");
  let W, H, pts = [];
  const mouse = { x: -999, y: -999 };
  function size() {
    W = c.width = c.offsetWidth * devicePixelRatio;
    H = c.height = c.offsetHeight * devicePixelRatio;
    const n = Math.min(90, Math.floor((c.offsetWidth * c.offsetHeight) / 16000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35 * devicePixelRatio, vy: (Math.random() - 0.5) * 0.35 * devicePixelRatio,
      r: (Math.random() * 1.6 + 0.6) * devicePixelRatio,
    }));
  }
  size(); addEventListener("resize", size);
  c.parentElement.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) * devicePixelRatio; mouse.y = (e.clientY - r.top) * devicePixelRatio;
  });
  const link = 130 * devicePixelRatio;
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < link) { p.x += (p.x - mouse.x) / dm; p.y += (p.y - mouse.y) / dm; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
      ctx.fillStyle = "rgba(200,255,26,.7)"; ctx.fill();
    }
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < link) {
          ctx.strokeStyle = `rgba(200,255,26,${0.18 * (1 - d / link)})`;
          ctx.lineWidth = devicePixelRatio * 0.6;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
    requestAnimationFrame(draw);
  })();
})();

/* ---------- Lightbox ---------- */
const lb = $("#lightbox"), lbImg = $("#lbImg");
let gallery = [], idx = 0;
function openLb(list, i) {
  gallery = list; idx = i;
  lbImg.src = gallery[idx].src; lbImg.alt = gallery[idx].alt;
  lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
}
function closeLb() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }
function stepLb(d) {
  idx = (idx + d + gallery.length) % gallery.length;
  lbImg.style.transform = "scale(.9)";
  setTimeout(() => { lbImg.src = gallery[idx].src; lbImg.alt = gallery[idx].alt; lbImg.style.transform = ""; }, 150);
}
document.addEventListener("click", (e) => {
  const fig = e.target.closest(".zoomable, .post");
  if (!fig) return;
  const imgs = $$(".zoomable img, .post img");
  openLb(imgs, imgs.indexOf($("img", fig)));
});
$("#lbClose").addEventListener("click", closeLb);
$("#lbPrev").addEventListener("click", () => stepLb(-1));
$("#lbNext").addEventListener("click", () => stepLb(1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
});

/* ---------- Like button with particle burst ---------- */
const likeBtn = $("#likeBtn"), likeLabel = $("#likeLabel");
const setLiked = (on) => {
  likeBtn.classList.toggle("liked", on);
  likeBtn.setAttribute("aria-pressed", on);
  likeLabel.textContent = on ? "Liked — Thank you!" : "Like";
};
try { setLiked(localStorage.getItem("cs-liked") === "1"); } catch (e) {}
likeBtn.addEventListener("click", () => {
  const on = !likeBtn.classList.contains("liked");
  setLiked(on);
  try { localStorage.setItem("cs-liked", on ? "1" : "0"); } catch (e) {}
  if (!on) return;
  const rip = document.createElement("span"); rip.className = "rip"; likeBtn.appendChild(rip);
  setTimeout(() => rip.remove(), 700);
  const colors = ["#c8ff1a", "#ff2d55", "#ffffff", "#9be000", "#ffd400"];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("span");
    const a = (Math.PI * 2 * i) / 18, dist = 60 + Math.random() * 50;
    p.className = "p";
    p.style.setProperty("--x", Math.cos(a) * dist + "px");
    p.style.setProperty("--y", Math.sin(a) * dist + "px");
    p.style.setProperty("--c", colors[i % colors.length]);
    likeBtn.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
});

/* ---------- Contact links ---------- */
const cl = $("#contactLinks");
const items = [
  CONTACT.email && [`mailto:${CONTACT.email}`, "✉ " + CONTACT.email],
  CONTACT.phone && [`tel:${CONTACT.phone.replace(/\s/g, "")}`, "☎ " + CONTACT.phone],
  CONTACT.instagram && [CONTACT.instagram, "Instagram"],
  CONTACT.linkedin && [CONTACT.linkedin, "LinkedIn"],
  CONTACT.behance && [CONTACT.behance, "Behance"],
].filter(Boolean);
items.forEach(([href, label]) => {
  const a = document.createElement("a");
  a.href = href; a.textContent = label;
  if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  cl.appendChild(a);
});

$("#year").textContent = new Date().getFullYear();
