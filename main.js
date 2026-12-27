/* =========================================================
   Mohammad Golam Hossain Chowdhury, portfolio, main.js
   ========================================================= */

/* ---------- EDIT YOUR LINKS HERE ---------- */
const PHONE = "+8801890079689";
const PHONE2 = "+8801918307907";
const EMAIL = "mghsohelchy@gmail.com";
const LINKS = {
  linkedin:  "https://www.linkedin.com/in/mohammad-golam-hossain-chowdhury-973a9223b/",
  github:    "https://github.com/mghsohelchy",
  instagram: "https://www.instagram.com/mgh_sohel/",
  facebook:  "https://www.facebook.com/mohammed.shoel.35/",
  whatsapp:  "https://wa.me/" + PHONE.replace(/\D/g, ""),   // uses the phone number from your CV
  gmail:     "mailto:" + EMAIL,
  phone:     "tel:" + PHONE,
  phone2:    "tel:" + PHONE2,
  map:       "https://www.google.com/maps/search/?api=1&query=Old+Chandgaon+Thana+Chattogram",
  cv:        "Mohammad_Golam_Hossain_Chowdhury-CV.pdf",                                      // your CV (already included in this folder)
  credly:    "https://www.credly.com/"                      // <- paste your full Credly / NetAcad profile URL here
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Links and contact text ---------- */
$$("[data-link]").forEach(a => {
  const url = LINKS[a.dataset.link] || "#";
  a.href = url;
  if (a.dataset.link === "cv") a.setAttribute("download", "Mohammad_Golam_Hossain_Chowdhury_CV.pdf");
  if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
});
$$("[data-text='email']").forEach(e => (e.textContent = EMAIL));
$$("[data-text='phone']").forEach(e => (e.textContent = PHONE.replace(/^(\+880)(\d{4})(\d{6})$/, "$1 $2 $3")));
$$("[data-text='phone2']").forEach(e => (e.textContent = PHONE2.replace(/^(\+880)(\d{4})(\d{6})$/, "$1 $2 $3")));
$("#year").textContent = new Date().getFullYear();

/* ---------- Loading transition ---------- */
const hideLoader = () => document.body.classList.remove("loading");
addEventListener("load", () => setTimeout(hideLoader, 450));
setTimeout(hideLoader, 3000); // safety: never leave the loader up

/* ---------- Mobile menu ---------- */
const menu = $("#menu"), burger = $("#burger");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("a", menu).forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

/* ---------- Scroll: nav state, active section, progress, back-to-top ---------- */
const nav = $("#nav"), toTop = $("#toTop"), progress = $("#progress");
const sections = $$("main section[id]");
const links = $$("a", menu);
const nativeProgress = CSS.supports("animation-timeline: scroll()");
function onScroll() {
  const y = scrollY;
  nav.classList.toggle("scrolled", y > 30);
  toTop.classList.toggle("show", y > 700);
  if (!nativeProgress) {
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  }
  let cur = sections[0].id;
  sections.forEach(s => { if (y >= s.offsetTop - 220) cur = s.id; });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Fade-in / slide-up on scroll ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  });
}, { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

/* ---------- Subtle animated network nodes ---------- */
function network(cv) {
  const ctx = cv.getContext("2d");
  const rgb = cv.dataset.rgb || "29,91,255";
  const count = +cv.dataset.count || 30, maxD = +cv.dataset.dist || 140;
  let W, H, pts = [], visible = true, raf;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(12, Math.round(count * Math.min(W / 1200, 1.2)));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28, r: Math.random() * 1.4 + 1 }));
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillStyle = `rgba(${rgb},.6)`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < maxD) {
          ctx.strokeStyle = `rgba(${rgb},${.22 * (1 - d / maxD)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    if (visible) raf = requestAnimationFrame(draw);
  }
  resize();
  addEventListener("resize", resize);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible && !reduce) draw();
  }).observe(cv);
  if (reduce) draw();
}
$$("canvas.net").forEach(network);


/* ---------- Typing role (hero) ---------- */
(() => {
  const ROLES = ["IT Support Engineer", "NOC Engineer", "Network Engineer", "Network Automation"];
  const el = $("#typed");
  if (!el) return;
  if (reduce) { el.textContent = ROLES[0]; return; }
  let r = 0, c = 0, del = false;
  (function tick() {
    const w = ROLES[r];
    el.textContent = w.slice(0, c);
    let wait = del ? 38 : 85;
    if (!del && c === w.length) { del = true; wait = 1500; }
    else if (del && c === 0) { del = false; r = (r + 1) % ROLES.length; wait = 350; }
    c += del ? -1 : 1;
    setTimeout(tick, wait);
  })();
})();

/* ---------- Tech strip: duplicate items for a seamless right-to-left loop ---------- */
(() => {
  const t = $("#track");
  if (!t) return;
  const n = t.children.length;
  t.innerHTML += t.innerHTML;
  [...t.children].slice(n).forEach(li => li.setAttribute("aria-hidden", "true"));
})();

/* ---------- Terminal: automation typing loop ---------- */
(() => {
  const pre = $("#term");
  if (!pre) return;
  const script = [
    ["c", "$ ssh noc@core-sw01"],
    ["o", "core-sw01# show ip ospf neighbor"],
    ["o", "> 2 neighbors in FULL state"],
    ["c", "$ ansible-playbook backup.yml"],
    ["o", "> ok=12 changed=3 failed=0"],
    ["c", "$ python3 link_check.py"],
    ["o", "> all uplinks up [ OK ]"]
  ];
  const render = lines => (pre.innerHTML = lines.map(l => `<span class="${l[0]}">${l[1]}</span>`).join("\n"));
  if (reduce) { render(script); return; }
  let started = false;
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting || started) return;
    started = true; obs.disconnect();
    const done = []; let i = 0;
    (function nextLine() {
      if (i >= script.length) { setTimeout(() => { i = 0; done.length = 0; nextLine(); }, 4000); return; }
      const [cls, text] = script[i]; let c = 0;
      (function type() {
        render([...done, [cls, text.slice(0, c) + "▌"]]);
        if (c < text.length) { c++; setTimeout(type, cls === "c" ? 50 : 20); }
        else { done.push([cls, text]); i++; setTimeout(nextLine, cls === "c" ? 300 : 600); }
      })();
    })();
  }, { threshold: .4 }).observe(pre);
})();

/* ---------- Pointer effects: card tilt + spotlight, magnetic buttons, cursor glow ---------- */
if (matchMedia("(hover: hover)").matches && !reduce) {
  $$(".tilt").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
      card.style.transform = `perspective(900px) rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 9}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
  $$(".magnetic").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
  const glow = $("#cursorGlow");
  if (glow) {
    addEventListener("pointermove", e => { glow.classList.add("on"); glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; }, { passive: true });
    document.addEventListener("pointerleave", () => glow.classList.remove("on"));
  }
}

/* ---------- Contact form: opens the visitor's email app ---------- */

/* ---------- Contact Form: Open Gmail Compose ---------- */

const contactForm = $("#form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const el = e.target.elements;
    const note = $("#formNote");

    const name = el.name.value.trim();
    const mail = el.email.value.trim();
    const subj = el.subject.value.trim();
    const msg = el.msg.value.trim();

    // Validate form
    if (
      !name ||
      !/^\S+@\S+\.\S+$/.test(mail) ||
      !subj ||
      !msg
    ) {
      note.textContent = "Please fill in all fields with a valid email.";
      return;
    }

    // Prepare email content
    const body = `${msg}\n\nFrom: ${name}\nEmail: ${mail}`;

    // Gmail Compose URL
    const gmailURL =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + encodeURIComponent(EMAIL) +
      "&su=" + encodeURIComponent(subj) +
      "&body=" + encodeURIComponent(body);

    // Open Gmail in a new tab
    const gmailWindow = window.open(gmailURL, "_blank");

    if (gmailWindow) {
      note.textContent = "Gmail Compose opened successfully!";
      contactForm.reset();
    } else {
      note.textContent = "Please allow pop-ups to open Gmail.";
    }
  });
}
