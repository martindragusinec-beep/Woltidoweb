/* ============================================================
   WOLTIDO — shared site script (CZ)
   Builds header (mega menu), mobile nav, footer, sticky CTA.
   Loaded on every page.
   ============================================================ */
(function () {
  "use strict";

  /* ---- Stock imagery (Unsplash) ---- */
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w || 900}&q=70`;
  const IMG = {
    houseDusk:    U("1564013799919-ab600027ffc6", 1200),
    interiorWarm: U("1600585154340-be6161a56a0c", 1200),
    livingMin:    U("1618221195710-dd6b41faaea6", 1200),
    interior2:    U("1600607687939-ce8a6c25118c", 1000),
    villaPool:    U("1613490493576-7fde63acd811", 1000),
    solarRoof:    U("1509391366360-2e959784a276", 1000),
    solarField:   U("1611365892117-00ac5ef43c90", 1000),
    thermostat:   U("1558002038-1055907df827", 900),
    smartHome:    U("1585060544812-6b45742d762f", 900),
    battery:      U("1620714223084-8fcacc6dfd8d", 900),
    appPhone:     U("1556656793-08538906a9f8", 900),
    commercial:   U("1497440001374-f26997328c1b", 1000),
    kitchen:      U("1556912173-3bb406ef7e77", 900),
    cozy:         U("1616594039964-ae9021a400a0", 1200),
    family:       U("1609220136736-443140cffec6", 1000),
    engineer:     U("1581092160607-ee22621dd758", 1000),
  };
  window.WOLTIDO = { IMG };

  /* ---- Inline icons ---- */
  const I = {
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    arr: '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    heat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3c0 3-2 3-2 6s2 3 2 6"/><path d="M16 3c0 3-2 3-2 6s2 3 2 6"/><path d="M12 3c0 3-2 3-2 6s2 3 2 6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="7" y2="7"/><line x1="17" y1="17" x2="19.1" y2="19.1"/><line x1="4.9" y1="19.1" x2="7" y2="17"/><line x1="17" y1="7" x2="19.1" y2="4.9"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/></svg>',
    euro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4A6.5 6.5 0 1 0 14.5 20M4 9h7M4 13h7"/></svg>',
    battery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="16" height="10" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/><line x1="6" y1="11" x2="6" y2="13"/><line x1="10" y1="11" x2="10" y2="13"/></svg>',
    phoneApp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M9 6h.01M15 6h.01M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/></svg>',
  };
  window.WOLTIDO.I = I;

  /* ---- Mega menu data (CZ) ---- */
  const MEGA = {
    tc: {
      label: "Tepelná čerpadla", href: "tepelna-cerpadla.html",
      headIcon: I.heat, headLabel: "Tepelná čerpadla pro váš domov",
      banner: {
        img: IMG.cozy, top: "Aktuální akce", topBadge: "TOP",
        title: "Tepelné čerpadlo na míru",
        pill: "až −35 % nákladů na vytápění",
        text: "Výpočet, montáž a servis z jedné ruky — fixní ceny od 7 999 €.",
        cta: "Nezávazná konzultace", ctaHref: "kontakt.html"
      },
      rows: [
        { img: IMG.houseDusk, title: "Poradenství & výpočet", badge: ["violet", "Prvotní kontrola"], href: "tc-poradenstvi.html" },
        { img: IMG.interiorWarm, title: "Výměna kotle (olej / plyn)", href: "tc-vymena-kotle.html" },
        { img: IMG.villaPool, title: "Balíčky & fixní ceny", href: "tc-balicky.html" },
        { img: IMG.solarRoof, title: "Kombinovat s fotovoltaikou", badge: ["green", "Vlastní spotřeba"], href: "tc-kombinace-fve.html" },
      ],
      foot: { label: "Všechna témata tepelných čerpadel", href: "tepelna-cerpadla.html" }
    },
    fv: {
      label: "Fotovoltaika", href: "fotovoltaika.html",
      headIcon: I.sun, headLabel: "Fotovoltaika pro váš domov",
      banner: {
        img: IMG.solarRoof, top: "Solar-Rechner", topBadge: "NOVÉ",
        title: "Vlastní solární elektřina ze střechy",
        pill: "úspora až 2 500 € / rok",
        text: "Prémiové panely, baterie i wallbox — instalace na klíč.",
        cta: "Spustit kalkulačku", ctaHref: "solar-rechner.html"
      },
      rows: [
        { img: IMG.family, title: "Fotovoltaika pro domácnosti", href: "fv-domacnosti.html" },
        { img: IMG.battery, title: "S bateriovým úložištěm", badge: ["violet", "Soběstačnost"], href: "fv-baterie.html" },
        { img: IMG.solarField, title: "Kombinace s tepelným čerpadlem", badge: ["green", "Vlastní spotřeba"], href: "fv-kombinace-tc.html" },
        { img: IMG.commercial, title: "Fotovoltaika pro firmy", href: "fv-firmy.html" },
      ],
      foot: { label: "Všechna témata fotovoltaiky", href: "fotovoltaika.html" }
    },
    ai: {
      label: "AI &amp; Řízení", href: "ai-rizeni.html",
      headIcon: I.cpu, headLabel: "Chytré řízení energií",
      banner: {
        img: IMG.smartHome, top: "Chytrá domácnost", topBadge: "NOVÉ",
        title: "AI energetický management",
        pill: "až +43 % úspory",
        text: "„Mozek“ vašeho domu — FVE, čerpadlo a baterie plně automaticky.",
        cta: "Zjistit více", ctaHref: "ai-rizeni.html"
      },
      rows: [
        { img: IMG.thermostat, title: "Chytré řízení energií", badge: ["violet", "AI"], href: "ai-rizeni.html" },
        { img: IMG.solarField, title: "Jak AI šetří náklady", href: "ai-uspory.html" },
        { img: IMG.appPhone, title: "Mobilní aplikace", href: "ai-aplikace.html" },
      ],
      foot: { label: "Vše o AI & řízení", href: "ai-rizeni.html" }
    }
  };

  const SIMPLE = [
    { label: "Rádce", href: "radce.html", key: "radce" },
    { label: "Kontakt", href: "kontakt.html", key: "kontakt" }
  ];

  const badgeHtml = (b) => b ? `<span class="badge badge--${b[0]}">${b[1]}</span>` : "";

  function megaPanel(m) {
    const rows = m.rows.map(r => `
      <a class="mega__row" href="${r.href}">
        <span class="mega__thumb"><img class="imgfill" loading="lazy" alt="" src="${r.img}"></span>
        <span>
          <span class="mega__row-title"><strong>${r.title}</strong>${badgeHtml(r.badge)}</span>
          <span class="link-arrow">Více informací ${I.arr}</span>
        </span>
      </a>`).join("");
    return `
    <div class="mega">
      <div class="mega__panel">
        <div class="mega__banner">
          <img class="imgfill" loading="lazy" alt="" src="${m.banner.img}">
          <div class="mega__banner-top">
            <span class="badge badge--red">${m.banner.topBadge}</span>
            <span class="eyebrow">${m.banner.top}</span>
          </div>
          <h3>${m.banner.title}</h3>
          <span class="pill-red">${m.banner.pill}</span>
          <p>${m.banner.text}</p>
          <a class="btn btn--light" href="${m.banner.ctaHref}">${m.banner.cta} ${I.arr}</a>
        </div>
        <div class="mega__list">
          <div class="mega__list-head">${m.headIcon}${m.headLabel}</div>
          ${rows}
          <div class="mega__list-foot"><a class="link-arrow" href="${m.foot.href}">${m.foot.label} ${I.arr}</a></div>
        </div>
      </div>
    </div>`;
  }

  /* ---- Build header ---- */
  function buildHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const page = document.body.dataset.page || "";

    const menuItems = Object.keys(MEGA).map(key => {
      const m = MEGA[key];
      const cur = page === key ? ' aria-current="page"' : "";
      return `
      <li class="nav__item has-mega" data-key="${key}">
        <a class="nav__link" href="${m.href}"${cur}>${m.label} ${I.chev}</a>
        ${megaPanel(m)}
      </li>`;
    }).join("");

    const simpleItems = SIMPLE.map(s => {
      const cur = page === s.key ? ' aria-current="page"' : "";
      return `<li class="nav__item"><a class="nav__link" href="${s.href}"${cur}>${s.label}</a></li>`;
    }).join("");

    host.innerHTML = `
    <div class="topbar">
      <div class="wrap topbar__row">
        <div class="topbar__left">
          <a href="tel:+4963223083128">${I.phone}<span>+49 6322 308 31 28</span></a>
          <span><span class="dot">●</span> Po–Pá 8:00–18:00 hod.</span>
        </div>
        <div class="topbar__right">
          <span>Designed in Germany · 30 let záruka</span>
          <a href="kontakt.html">Dotační poradenství KfW · BAFA</a>
        </div>
      </div>
    </div>
    <div class="wrap">
      <nav class="nav" aria-label="Hlavní navigace">
        <a class="logo" href="index.html" aria-label="WOLTIDO — domů">
          <img class="logo__img" src="assets/woltido-logo.png" alt="WOLTIDO">
          <span class="logo__claim">Značková tepelná čerpadla</span>
        </a>
        <ul class="nav__menu">
          ${menuItems}
          ${simpleItems}
        </ul>
        <div class="nav__actions">
          <a class="btn btn--ghost btn--sm" href="solar-rechner.html">Solar-Rechner</a>
          <a class="btn btn--primary btn--sm" href="kontakt.html"><span class="btn--cta-text">Konzultace</span> ${I.arr}</a>
          <button class="nav__burger" aria-label="Otevřít menu" aria-expanded="false"><span></span><span></span><span></span></button>
        </div>
      </nav>
    </div>`;

    wireHeader(host);
  }

  /* ---- Build mobile drawer ---- */
  function buildMobile() {
    const accs = Object.keys(MEGA).map(key => {
      const m = MEGA[key];
      const subs = m.rows.map(r => `
        <a class="macc__sub" href="${r.href}">${r.title}${badgeHtml(r.badge)}</a>`).join("");
      return `
      <div class="macc">
        <button class="macc__btn">${m.label} ${I.chev}</button>
        <div class="macc__panel"><div class="macc__panel-inner">
          <a class="macc__sub" href="${m.href}"><b>Přehled — ${m.label}</b></a>
          ${subs}
        </div></div>
      </div>`;
    }).join("");
    const simple = SIMPLE.map(s => `<a class="mnav__simple" href="${s.href}">${s.label}</a>`).join("");

    const wrap = document.createElement("div");
    wrap.className = "mnav";
    wrap.innerHTML = `
      <div class="mnav__scrim" data-close></div>
      <div class="mnav__panel" role="dialog" aria-label="Navigace">
        <div class="mnav__head">
          <span class="logo"><img class="logo__img" src="assets/woltido-logo.png" alt="WOLTIDO"></span>
          <button class="mnav__close" data-close aria-label="Zavřít">&times;</button>
        </div>
        <div class="mnav__body">
          ${accs}
          ${simple}
          <a class="mnav__simple" href="solar-rechner.html">Solar-Rechner (kalkulačka)</a>
          <div class="mnav__cta">
            <a class="btn btn--primary btn--lg" href="kontakt.html">Požádat o konzultaci ${I.arr}</a>
            <a class="btn btn--ghost" href="tel:+4963223083128">${I.phone} +49 6322 308 31 28</a>
          </div>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    wireMobile(wrap);
  }

  /* ---- Build footer ---- */
  function buildFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;
    const trust = [
      [I.shield, "30 let záruka", "na komponenty i instalaci"],
      [I.flag, "Designed in Germany", "prémiová kvalita"],
      [I.users, "8 000+ spokojených zákazníků", "v regionu DACH"],
      [I.tag, "Fixní ceny od 7 999 €", "včetně instalace"],
      [I.euro, "Dotace KfW · BAFA", "papírování vyřídíme za vás"],
    ].map(t => `<div class="footer__trust-item">${t[0]}<div><b>${t[1]}</b><span>${t[2]}</span></div></div>`).join("");

    host.innerHTML = `
    <div class="wrap">
      <div class="footer__trust">${trust}</div>
      <div class="footer__main">
        <div class="footer__brand">
          <a class="logo" href="index.html"><img class="logo__img" src="assets/woltido-logo.png" alt="WOLTIDO"></a>
          <p>Woltido je německý specialista na prémiová tepelná čerpadla a fotovoltaické systémy. Dodáváme zařízení od předních světových výrobců, zajišťujeme instalaci na klíč a dlouhodobý servis.</p>
        </div>
        <div class="footer__col">
          <h4>Tepelná čerpadla</h4>
          <ul>
            <li><a href="tc-poradenstvi.html">Poradenství & výpočet</a></li>
            <li><a href="tc-vymena-kotle.html">Výměna kotle (olej / plyn)</a></li>
            <li><a href="tc-balicky.html">Balíčky & fixní ceny</a></li>
            <li><a href="tc-kombinace-fve.html">Kombinace s fotovoltaikou</a></li>
          </ul>
        </div>
        <div class="footer__col">
          <h4>Fotovoltaika & AI</h4>
          <ul>
            <li><a href="fv-domacnosti.html">Fotovoltaika pro domácnosti</a></li>
            <li><a href="fv-baterie.html">S bateriovým úložištěm</a></li>
            <li><a href="ai-rizeni.html">Chytré řízení energií (AI)</a></li>
            <li><a href="solar-rechner.html">Solar-Rechner (kalkulačka)</a></li>
          </ul>
        </div>
        <div class="footer__col">
          <h4>Kontakt & Právní</h4>
          <ul>
            <li><a href="kontakt.html">Kontakt</a></li>
            <li><a href="radce.html">Rádce / Blog</a></li>
            <li><a href="impressum.html">Impressum</a></li>
            <li><a href="ochrana-udaju.html">Ochrana osobních údajů</a></li>
            <li><a href="obchodni-podminky.html">Obchodní podmínky</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} Woltido GmbH · Designed in Germany · Všechna práva vyhrazena</span>
        <div class="footer__legal">
          <a href="impressum.html">Impressum</a><a href="ochrana-udaju.html">Ochrana údajů</a><a href="obchodni-podminky.html">VOP</a>
        </div>
      </div>
    </div>`;
  }

  /* ---- Sticky mobile conversion bar (CRO) ---- */
  function buildStickyCta() {
    if (document.body.dataset.nostickycta) return;
    const bar = document.createElement("div");
    bar.className = "stickycta";
    bar.innerHTML = `
      <a class="stickycta__call" href="tel:+4963223083128" aria-label="Zavolat">${I.phone}</a>
      <a class="stickycta__main" href="kontakt.html">Bezplatná konzultace ${I.arr}</a>`;
    document.body.appendChild(bar);
    const onScroll = () => bar.classList.toggle("show", window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Header interactions ---- */
  function wireHeader(host) {
    const header = host;
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const items = host.querySelectorAll(".nav__item.has-mega");
    let closeTimer;
    items.forEach(item => {
      const open = () => { clearTimeout(closeTimer); items.forEach(i => i !== item && i.classList.remove("open")); item.classList.add("open"); };
      const close = () => { closeTimer = setTimeout(() => item.classList.remove("open"), 120); };
      item.addEventListener("mouseenter", open);
      item.addEventListener("mouseleave", close);
      const link = item.querySelector(".nav__link");
      link.addEventListener("focus", open);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") items.forEach(i => i.classList.remove("open")); });

    const burger = host.querySelector(".nav__burger");
    burger && burger.addEventListener("click", () => {
      const m = document.querySelector(".mnav");
      m && m.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  }

  function wireMobile(wrap) {
    const close = () => { wrap.classList.remove("open"); document.body.style.overflow = ""; };
    wrap.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
    wrap.querySelectorAll(".macc__btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const acc = btn.closest(".macc");
        const panel = acc.querySelector(".macc__panel");
        const isOpen = acc.classList.toggle("open");
        panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0";
      });
    });
    wrap.querySelectorAll("a[href]").forEach(a => {
      if (!a.hasAttribute("data-close")) a.addEventListener("click", close);
    });
  }

  /* ---- FAQ accordions ---- */
  function wireFaq() {
    document.querySelectorAll(".faq__q").forEach(q => {
      q.addEventListener("click", () => {
        const item = q.closest(".faq__item");
        const a = item.querySelector(".faq__a");
        const open = item.classList.toggle("open");
        a.style.maxHeight = open ? a.scrollHeight + "px" : "0";
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  function wireReveal() {
    const els = document.querySelectorAll(".fade-up");
    if (!("IntersectionObserver" in window) || !els.length) { els.forEach(e=>e.classList.add("in")); return; }
    const io = new IntersectionObserver((ents) => {
      ents.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  /* ---- Projects showcase ---- */
  function wireProjects() {
    const root = document.querySelector("[data-projects]");
    if (!root) return;
    const items = Array.from(root.querySelectorAll("[data-proj-item]"));
    if (!items.length) return;
    const img = root.querySelector("[data-proj-img]");
    const titleEl = root.querySelector("[data-proj-title]");
    const tagEl = root.querySelector("[data-proj-tag]");
    const badgeEl = root.querySelector("[data-proj-badge]");
    let idx = 0;
    function show(i) {
      idx = (i + items.length) % items.length;
      const el = items[idx]; const d = el.dataset;
      img.style.opacity = "0";
      const next = new Image();
      next.onload = () => { img.src = d.img; img.style.opacity = "1"; };
      next.src = d.img;
      setTimeout(() => { img.src = d.img; img.style.opacity = "1"; }, 220);
      titleEl.textContent = d.title; tagEl.textContent = d.tag; badgeEl.textContent = d.badge;
      items.forEach(x => x.classList.remove("active")); el.classList.add("active");
    }
    items.forEach((el, i) => el.addEventListener("click", () => show(i)));
    const prev = root.querySelector("[data-proj-prev]");
    const next = root.querySelector("[data-proj-next]");
    prev && prev.addEventListener("click", () => show(idx - 1));
    next && next.addEventListener("click", () => show(idx + 1));
  }

  /* ---- Track header height for 100vh hero ---- */
  function trackHeaderHeight() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const set = () => document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
    set();
    window.addEventListener("resize", set, { passive: true });
    setTimeout(set, 300);
  }

  /* ---- Animated count-up for stat numbers ---- */
  function wireCount() {
    const els = document.querySelectorAll(".statband__num, .proj-stats__num, .hero__stat .num, .dotace__big .num");
    if (!els.length) return;
    const findNumNode = (el) => {
      for (const n of el.childNodes) { if (n.nodeType === 3 && /\d/.test(n.nodeValue)) return n; }
      return null;
    };
    const run = (node) => {
      const raw = node.nodeValue;
      const m = raw.match(/^(\D*)([\d\u00a0 .,]*\d)(.*)$/);
      if (!m) return;
      const pre = m[1], numStr = m[2], suf = m[3];
      const isDec = numStr.includes(",");
      const target = parseFloat(numStr.replace(/[\u00a0 .]/g, "").replace(",", "."));
      if (!isFinite(target)) return;
      const dur = 1100, t0 = performance.now();
      const fmt = (v) => isDec ? v.toFixed(1).replace(".", ",") : Math.round(v).toLocaleString("cs-CZ").replace(/\u00a0/g, " ");
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        node.nodeValue = pre + fmt(target * e) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((ents) => {
      ents.forEach(e => { if (e.isIntersecting) { const n = findNumNode(e.target); if (n) run(n); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    els.forEach(e => io.observe(e));
  }

  /* ---- Reviews carousel ---- */
  function wireCarousel() {
    document.querySelectorAll("[data-carousel]").forEach(c => {
      const track = c.querySelector(".carousel__track");
      if (!track) return;
      const cards = Array.from(track.children);
      if (!cards.length) return;
      const prev = c.querySelector("[data-c-prev]");
      const next = c.querySelector("[data-c-next]");
      const dotsWrap = c.querySelector(".carousel__dots");
      const step = () => {
        const r = cards[0].getBoundingClientRect();
        const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "0") || 0;
        return r.width + gap;
      };
      const dots = [];
      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        cards.forEach((_, i) => {
          const b = document.createElement("button");
          b.setAttribute("aria-label", "Recenze " + (i + 1));
          b.addEventListener("click", () => track.scrollTo({ left: i * step(), behavior: "smooth" }));
          dotsWrap.appendChild(b);
          dots.push(b);
        });
      }
      const update = () => {
        const i = Math.round(track.scrollLeft / step());
        dots.forEach((d, j) => d.classList.toggle("active", j === i));
        if (prev) prev.disabled = track.scrollLeft <= 2;
        if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      };
      prev && prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
      next && next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
      let raf;
      track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
      window.addEventListener("resize", update);
      update();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    buildHeader();
    buildMobile();
    buildFooter();
    buildStickyCta();
    trackHeaderHeight();
    wireFaq();
    wireProjects();
    wireCarousel();
    wireReveal();
    wireCount();
  });
})();
