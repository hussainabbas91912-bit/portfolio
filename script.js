/* ============ DATA ============ */
// Websites shown on the laptop screen (from the CV). Swap or add freely.
const SITES = [
  { name:"Techluminara", url:"techluminara.com", text:"My portfolio of innovative tech projects and creative solutions.",
    accent:"#7c3aed", accent2:"#c084fc", bg:"#ffffff", fg:"#1b1235", card:"#f4f1fb",
    kicker:"Tech & Creativity", headline:"Ideas that light up the web", blurb:"Projects, tutorials and creative solutions for modern businesses.",
    cta:"Explore", emoji:"💡", cards:["Web Apps","Tutorials","Case Studies"], band:"Let's build your next big idea" },
  { name:"Famous Birthdays", url:"famousbirthdays.info", text:"Celebrating notable birthdays from around the world.",
    accent:"#ec4899", accent2:"#f9a8d4", bg:"#fff7fb", fg:"#2a1030", card:"#ffffff",
    kicker:"Today's birthdays", headline:"Who was born today?", blurb:"Discover celebrities, icons and legends sharing your birthday.",
    cta:"Search", emoji:"🎂", cards:["Actors","Musicians","Athletes"], band:"Find stars born on your birthday" },
  { name:"Peaknizer Logistics", url:"peaknizerlogistics.com", text:"Logistics that keep global operations running smoothly.",
    accent:"#2563eb", accent2:"#60a5fa", bg:"#0d1530", fg:"#eef2ff", card:"#18234a",
    kicker:"Global freight", headline:"Shipping made seamless", blurb:"Air, sea and road freight with real-time tracking worldwide.",
    cta:"Get a quote", emoji:"🚚", cards:["Air Freight","Ocean","Warehousing"], band:"Track your shipment in real time" },
  { name:"Eronest", url:"eronest.com", text:"A WooCommerce marketplace for fresh, natural foods.",
    accent:"#16a34a", accent2:"#86efac", bg:"#f6fdf7", fg:"#10281a", card:"#ffffff",
    kicker:"Farm to table", headline:"Fresh & natural, delivered", blurb:"Organic produce and pantry goods straight from local farms.",
    cta:"Shop now", emoji:"🥑", cards:["Fruits","Organic","Pantry"], band:"Free delivery on your first order" },
  { name:"ChicCharm Cosmetic", url:"chiccharmcosmetic.store", text:"A WooCommerce beauty shop for luxury cosmetics.",
    accent:"#be185d", accent2:"#f0abfc", bg:"#fff5f8", fg:"#3a0d22", card:"#ffffff",
    kicker:"Luxury beauty", headline:"Glow with confidence", blurb:"Premium skincare and makeup picked for every look.",
    cta:"Shop beauty", emoji:"💄", cards:["Skincare","Makeup","Fragrance"], band:"New collection just dropped" },
  { name:"Eurobridge Consultants", url:"eurobridgeconsultants.com", text:"Connecting clients with opportunities through expert consultancy.",
    accent:"#0f766e", accent2:"#5eead4", bg:"#ffffff", fg:"#0b2422", card:"#f0faf8",
    kicker:"Study & work abroad", headline:"Your bridge to Europe", blurb:"Expert guidance for visas, admissions and careers abroad.",
    cta:"Book a call", emoji:"🌍", cards:["Visas","Admissions","Careers"], band:"Start your journey with a free consultation" },
];

const ALL_PROJECTS = [
  ["famousbirthdays.info","Celebrating notable birthdays worldwide"],
  ["techluminara.com","Portfolio of innovative tech projects"],
  ["peaknizerlogistics.com","Logistics for seamless global operations"],
  ["ziaraatguide.com","Ziarat tour guide for sacred pilgrimages"],
  ["eronest.com","WooCommerce marketplace for natural foods"],
  ["chiccharmcosmetic.store","WooCommerce shop for luxury cosmetics"],
  ["trendistaan.pk","Online store for fashion & accessories"],
  ["eurobridgeconsultants.com","Expert consultancy services"],
  ["arbaeenwalk.info","Faith-driven resources for pilgrims"],
];

// Placeholder app concepts for the phones. Replace with real apps later.
const APPS = [
  { name:"Mintly", desc:"Personal finance tracker" },
  { name:"Pulse", desc:"Fitness & habit coach" },
  { name:"Nomad", desc:"Travel planner" },
];

const SKILLS = [
  ["🧩","Plugin Integration","Connecting the right plugins and making them work smoothly together."],
  ["🎨","Customization","Custom themes and layouts that match your brand."],
  ["🛍️","Shopify Development","Shopify stores that are built to sell."],
  ["📦","Shopify Inventory","Product, stock and catalog management done right."],
  ["🔄","Updates & Maintenance","Regular updates, backups and security checks."],
  ["📝","Content Management","Structured, easy-to-edit content for your team."],
  ["🔍","On-Page SEO","Clean markup, metadata and content structure."],
  ["📱","Responsive Design","Looks great on every screen size."],
  ["⚡","Performance","Fast load times and strong Core Web Vitals."],
  ["📈","Search Engine Optimization","More visibility, traffic and leads."],
];

const SPHERE_TAGS = ["WordPress","Shopify","WooCommerce","Elementor","SEO","PHP","JavaScript","HTML","CSS",
  "Responsive","Speed","Plugins","Themes","On-Page SEO","Stores","Hosting","UX","Maintenance"];

/* ============ HELPERS ============ */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const clamp = (v,a=0,b=1) => Math.min(b, Math.max(a, v));
const map = (v,a,b) => clamp((v-a)/(b-a));
const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function sectionProgress(el){
  const r = el.getBoundingClientRect();
  return clamp(-r.top / (el.offsetHeight - innerHeight));
}

/* ============ BUILD DOM ============ */
// split hero name into letters
(() => {
  const h = $(".split"); let i = 0;
  h.innerHTML = h.innerHTML.split("<br>").map((word, w) =>
    [...word].map(c => `<span class="ch${w ? " g" : ""}" aria-hidden="true" style="--i:${i++}">${c}</span>`).join("")
  ).join("<br>");
})();

// laptop slides
$("#slides").innerHTML = SITES.map(s => `
  <div class="site" style="--a:${s.accent};--a2:${s.accent2};--bg:${s.bg};--fg:${s.fg};--card:${s.card}">
    <div class="site-page">
      <div class="s-nav"><b>${s.name}</b><span></span><span></span><span></span><i>${s.cta}</i></div>
      <div class="s-hero">
        <div><small>${s.kicker}</small><h4>${s.headline}</h4><p>${s.blurb}</p>
          <div class="s-btns"><em>${s.cta}</em><u>Learn more</u></div></div>
        <div class="s-art"><div class="o1"></div><div class="o2"></div><div class="emoji">${s.emoji}</div>
          <div class="o3">${s.cards[0]}<small></small><small></small></div></div>
      </div>
      <div class="s-cards">${s.cards.map(c => `<div><span></span><b>${c}</b><p></p><p></p></div>`).join("")}</div>
      <div class="s-band"><b>${s.band}</b><span>${s.cta} →</span></div>
      <div class="s-grid">${"<div></div>".repeat(6)}</div>
      <div class="s-foot"></div>
    </div>
  </div>`).join("");
$("#capDots").innerHTML = SITES.map(() => "<i></i>").join("");

// project chips
$("#chips").innerHTML = ALL_PROJECTS.map(([d,t],i) =>
  `<a class="chip rv" data-r="card" style="--d:${(i%3)*.08}s" href="https://${d}" target="_blank" rel="noopener"><b>${d}</b><p>${t}</p></a>`).join("");

// phones
const nav = '<div class="a-nav"><i class="on"></i><i></i><i></i><i></i></div>';
const appScreens = [
  `<div class="app"><div class="app-page">
     <div class="a-top"><div><small>Total balance</small><b>Mintly</b></div><div class="a-av"></div></div>
     <div class="a-card grad"><small>This month</small><div class="a-big">$4,280</div>
       <div class="bars"><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i class="on" style="height:90%"></i><i style="height:60%"></i><i style="height:75%"></i></div></div>
     <div class="a-split"><div class="a-card"><small>Income</small><h5>$6,100</h5></div><div class="a-card"><small>Spent</small><h5>$1,820</h5></div></div>
     <div class="a-row"><i>🛒</i><div><b>Groceries</b><small>Today</small></div><span>-$54</span></div>
     <div class="a-row"><i>☕</i><div><b>Coffee</b><small>Today</small></div><span>-$4</span></div>
     <div class="a-row"><i>💼</i><div><b>Salary</b><small>Yesterday</small></div><span>+$3,200</span></div>
     <div class="a-row"><i>🎬</i><div><b>Movies</b><small>Mon</small></div><span>-$18</span></div>
     <div class="a-row"><i>🚕</i><div><b>Ride</b><small>Sun</small></div><span>-$12</span></div>
   </div>${nav}</div>`,
  `<div class="app"><div class="app-page">
     <div class="a-top"><div><small>Good morning</small><b>Pulse</b></div><div class="a-av"></div></div>
     <div class="a-tabs"><span>Today</span><span>Week</span><span>Month</span></div>
     <div class="ring"><div>7,240<small>of 10k steps</small></div></div>
     <div class="a-split"><div class="a-card"><small>Calories</small><h5>486</h5></div><div class="a-card"><small>Heart</small><h5>72 bpm</h5></div></div>
     <div class="a-card dark"><h5>Morning HIIT</h5><small>20 min · 8 exercises</small></div>
     <div class="a-row"><i>🧘</i><div><b>Yoga flow</b><small>15 min</small></div><span>▶</span></div>
     <div class="a-row"><i>🏃</i><div><b>5k run</b><small>32 min</small></div><span>▶</span></div>
     <div class="a-row"><i>💧</i><div><b>Water</b><small>6 / 8 glasses</small></div><span>+</span></div>
   </div>${nav}</div>`,
  `<div class="app"><div class="app-page">
     <div class="a-top"><div><small>Where to next?</small><b>Nomad</b></div><div class="a-av"></div></div>
     <div class="a-search">🔍 Search destinations</div>
     <div class="dest" style="background:linear-gradient(135deg,#7c3aed,#ec4899)"><b>Hunza Valley</b><small>Pakistan · 4.9 ★</small></div>
     <div class="dest" style="background:linear-gradient(135deg,#0ea5e9,#6366f1)"><b>Santorini</b><small>Greece · 4.8 ★</small></div>
     <div class="dest" style="background:linear-gradient(135deg,#f59e0b,#ef4444)"><b>Istanbul</b><small>Türkiye · 4.8 ★</small></div>
     <div class="a-row"><i>✈️</i><div><b>Flights</b><small>Best prices</small></div><span>›</span></div>
   </div>${nav}</div>`
];
$("#phones").innerHTML = appScreens.map(a => `<div class="phone"><div class="scr"><div class="island"></div>${a}</div></div>`).join("");
$("#appLabels").innerHTML = APPS.map(a => `<div class="app-label"><b>${a.name}</b><p>${a.desc}</p><span>Concept</span></div>`).join("");

// skill cards
$("#cards").innerHTML = SKILLS.map(([ico,t,d],i) =>
  `<div class="card rv" data-r="card" style="--d:${(i%4)*.08}s"><div class="card-in"><div class="card-ico">${ico}</div><h3>${t}</h3><p>${d}</p></div></div>`).join("");

// sphere tags
const sphere = $("#sphere");
const pts = SPHERE_TAGS.map((t,i,arr) => {
  const n = arr.length, phi = Math.acos(1 - 2*(i+.5)/n), th = Math.PI*(1+Math.sqrt(5))*i;
  const el = document.createElement("span");
  el.textContent = t; if (i % 5 === 0) el.className = "hl";
  sphere.appendChild(el);
  return { el, x:Math.sin(phi)*Math.cos(th), y:Math.cos(phi), z:Math.sin(phi)*Math.sin(th) };
});
$("#yr").textContent = new Date().getFullYear();

/* ============ REVEAL ON SCROLL ============ */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$("[data-count]", e.target).forEach(countUp);
  io.unobserve(e.target);
}), { threshold:.15, rootMargin:"0px 0px -8% 0px" });
$$(".rv").forEach(el => io.observe(el));

function countUp(el){
  const end = +el.dataset.count, start = end > 1000 ? end - 40 : 0, t0 = performance.now();
  const step = now => {
    const t = clamp((now - t0) / 1600);
    el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ============ CARD TILT ============ */
$$(".card").forEach(card => {
  const inner = $(".card-in", card);
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    inner.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 18 + "deg");
    inner.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 18 + "deg");
  });
  card.addEventListener("pointerleave", () => { inner.style.setProperty("--rx","0deg"); inner.style.setProperty("--ry","0deg"); });
});

/* ============ MOUSE ============ */
let mx = 0, my = 0;
const glow = $("#glow");
addEventListener("pointermove", e => {
  mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
  glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
});

/* ============ SCROLL SCENES ============ */
const navEl = $("#nav"), bar = $("#progress"), heroInner = $("#heroInner");
const m1 = $("#m1"), m2 = $("#m2");
const work = $("#work"), laptop = $("#laptop"), lid = $("#lid"), lapGlow = $("#lapGlow");
const slides = $$(".site"), pages = $$(".site-page"), dots = $$("#capDots i");
const caption = $(".caption"), capTitle = $("#capTitle"), capText = $("#capText"), urlEl = $("#url");
const apps = $("#apps"), phonesStage = $("#phonesStage"), phones = $$(".phone"), appPages = $$(".app-page"), appLabels = $("#appLabels");
const timeline = $("#timeline"), tFill = $("#tFill");
const darkSections = [work, $("#contact")];
let current = -1;

function fitPhones(){
  const pw = phones[0].offsetWidth;
  phonesStage.style.setProperty("--fit", Math.min(1, innerWidth / (pw * 3.6)).toFixed(3));
}
addEventListener("resize", fitPhones); fitPhones();

function setSite(i){
  if (i === current) return;
  current = i;
  dots.forEach((d,k) => d.classList.toggle("on", k === i));
  urlEl.textContent = SITES[i].url;
  caption.classList.add("fade");
  setTimeout(() => {
    capTitle.textContent = SITES[i].name; capText.textContent = SITES[i].text;
    caption.classList.remove("fade");
  }, 180);
}

function onScroll(){
  const y = scrollY, docH = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${y / docH})`;
  navEl.classList.toggle("solid", y > 40 && !darkSections.some(s => { const r = s.getBoundingClientRect(); return r.top < 60 && r.bottom > 60; }));
  navEl.classList.toggle("dark", darkSections.some(s => { const r = s.getBoundingClientRect(); return r.top < 60 && r.bottom > 60; }));

  // hero parallax
  if (y < innerHeight * 1.2) {
    const h = y / innerHeight;
    heroInner.style.transform = `translateY(${y * .35}px) rotateX(${h * 12}deg) scale(${1 - h * .12})`;
    heroInner.style.opacity = 1 - h * 1.1;
  }

  // marquee
  m1.style.transform = `translateX(${-(y * .35) % 2000}px)`;
  m2.style.transform = `translateX(${-1200 + (y * .3) % 1200}px)`;

  // laptop: lid opens, then screen flips through sites
  const p = sectionProgress(work);
  const o = ease(map(p, 0, .24));
  lid.style.transform = `rotateX(${-88 + 88 * o}deg)`;
  laptop.style.transform = `translateY(${(1 - o) * 6}vh) rotateX(${58 - 46 * o}deg) rotateY(${-24 + 24 * o}deg) rotateZ(${(1 - o) * 8}deg) scale(${.5 + .5 * o})`;
  lapGlow.style.opacity = o;
  const f = map(p, .3, .96) * (SITES.length - 1);
  slides.forEach((s,i) => {
    const d = i - f;
    s.style.transform = `translateX(${d * 100}%) scale(${1 - Math.min(Math.abs(d), 1) * .08})`;
    pages[i].style.transform = `translateY(${-map(f - i, -.05, .45) * 42}%)`;
  });
  setSite(Math.round(f));

  // phones: stacked -> fan out in 3D -> screens scroll
  const q = sectionProgress(apps);
  const a = ease(map(q, .02, .38)), sw = map(q, .38, 1);
  phones.forEach((ph,i) => {
    const k = i - 1;
    ph.style.transform =
      `translateX(${k * a * 112}%) translateY(${(1 - a) * (k * -4 + 6)}%) translateZ(${k === 0 ? a * 70 : (1 - a) * k * 30 - a * 20}px)
       rotateY(${-k * a * 24 + (sw - .5) * 16}deg) rotateX(${(1 - a) * 55 + (sw - .5) * -4}deg) rotateZ(${(1 - a) * (k * 10 - 14)}deg)`;
    appPages[i].style.transform = `translateY(${-map(q, .4 + i * .04, .95) * 38}%)`;
  });
  appLabels.classList.toggle("on", a > .9);

  // timeline line fill
  const tr = timeline.getBoundingClientRect();
  tFill.style.transform = `scaleY(${clamp((innerHeight * .6 - tr.top) / tr.height)})`;
}

/* ============ LOOP ============ */
let ay = 0, ax = -.35, lastY = -1;
const sphereWrap = $(".sphere-wrap");
function frame(){
  if (scrollY !== lastY) { lastY = scrollY; onScroll(); }
  // rotating tag sphere (only while hero is visible)
  if (scrollY < innerHeight * 1.2) {
    ay += reduce ? 0 : .004 + mx * .02;
    ax += ((-.35 + my * .8) - ax) * .05;
    const R = sphereWrap.offsetWidth * .42, cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
    for (const p of pts) {
      const x1 = p.x * cy + p.z * sy, z1 = -p.x * sy + p.z * cy;
      const y2 = p.y * cx - z1 * sx, z2 = p.y * sx + z1 * cx;
      const s = .65 + (z2 + 1) * .3;
      p.el.style.transform = `translate(-50%,-50%) translate3d(${x1 * R}px,${y2 * R}px,0) scale(${s})`;
      p.el.style.opacity = .35 + (z2 + 1) * .325;
      p.el.style.zIndex = Math.round(z2 * 100) + 100;
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
