/* ============================================================
   WOLTIDO — vícekrokový formulář „První konzultace" (CZ)
   Vanilla, self-contained. Renders into [data-leadform].
   ============================================================ */
(function () {
  "use strict";
  const I = (window.WOLTIDO && window.WOLTIDO.I) || {};

  const ic = {
    heat: I.heat || "", sun: I.sun || "", combo: I.bolt || "", cpu: I.cpu || "",
    house: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M9 6h.01M15 6h.01M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M11 12l9-9 3 3M16 7l3 3"/></svg>',
    fire: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.5 0 3-1 3-3 0-2-2-3-1-5-3 1-5 3.5-5 6.5 0 .35.04.69.1 1z"/><path d="M12 2c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4"/></svg>',
    check: I.check || '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arr: I.arr || '<svg class="arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  };

  function build(host) {
    const state = { zajem: "", budova: "", topeni: "", plz: "", name: "", email: "", tel: "", msg: "", gdpr: false };
    let step = 0;
    const TOTAL = 5;

    const optBtn = (group, val, icon, title, sub) => `
      <button type="button" class="opt" data-group="${group}" data-val="${val}">
        <span class="opt__ic">${icon}</span>
        <span>${title}${sub ? `<small>${sub}</small>` : ""}</span>
      </button>`;

    function render() {
      const segs = Array.from({ length: TOTAL }, (_, i) =>
        `<span class="seg ${i < step ? "done" : i === step ? "active" : ""}"></span>`).join("");
      host.innerHTML = `
      <div class="leadform">
        <div class="leadform__head">
          <div class="leadform__progress">${segs}</div>
          <div class="leadform__stepnum">${step < TOTAL ? `Krok ${step + 1} z ${TOTAL}` : "Hotovo"}</div>
        </div>
        <div class="leadform__body">${stepHtml()}</div>
      </div>`;
      wire();
    }

    function stepHtml() {
      switch (step) {
        case 0: return `
          <div class="leadform__step active">
            <h3 class="leadform__q">O co máte zájem?</h3>
            <p class="leadform__hint">Vyberte hlavní téma — poradíme vám vždy komplexně.</p>
            <div class="optgrid">
              ${optBtn("zajem", "Tepelné čerpadlo", ic.heat, "Tepelné čerpadlo", "Úsporné vytápění")}
              ${optBtn("zajem", "Fotovoltaika", ic.sun, "Fotovoltaika", "Vlastní elektřina")}
              ${optBtn("zajem", "Kombinace TČ + FVE", ic.combo, "Kombinace", "TČ + fotovoltaika")}
              ${optBtn("zajem", "AI & Řízení", ic.cpu, "AI & Řízení", "Chytré propojení")}
            </div>
            <div class="leadform__nav">
              <button class="leadform__back" hidden>${ic.back} Zpět</button>
              <button class="btn btn--primary" data-next disabled>Pokračovat ${ic.arr}</button>
            </div>
          </div>`;
        case 1: return `
          <div class="leadform__step active">
            <h3 class="leadform__q">O jakou budovu jde?</h3>
            <p class="leadform__hint">Podle toho navrhneme správný výkon i dotaci.</p>
            <div class="optgrid">
              ${optBtn("budova", "Rodinný dům", ic.house, "Rodinný dům")}
              ${optBtn("budova", "Bytový dům", ic.building, "Bytový dům")}
              ${optBtn("budova", "Novostavba", ic.house, "Novostavba")}
              ${optBtn("budova", "Firma", ic.building, "Firma / provoz")}
            </div>
            <div class="leadform__nav">
              <button class="leadform__back">${ic.back} Zpět</button>
              <button class="btn btn--primary" data-next disabled>Pokračovat ${ic.arr}</button>
            </div>
          </div>`;
        case 2: return `
          <div class="leadform__step active">
            <h3 class="leadform__q">Jaký máte stávající zdroj vytápění?</h3>
            <p class="leadform__hint">Pomůže nám odhadnout potenciál úspory a dotaci.</p>
            <div class="optgrid">
              ${optBtn("topeni", "Plyn", ic.fire, "Plynový kotel")}
              ${optBtn("topeni", "Olej", ic.fire, "Olejový kotel")}
              ${optBtn("topeni", "Elektřina", ic.combo, "Elektrické vytápění")}
              ${optBtn("topeni", "Jiné", ic.house, "Tuhá paliva / jiné")}
            </div>
            <div class="leadform__nav">
              <button class="leadform__back">${ic.back} Zpět</button>
              <button class="btn btn--primary" data-next disabled>Pokračovat ${ic.arr}</button>
            </div>
          </div>`;
        case 3: return `
          <div class="leadform__step active">
            <h3 class="leadform__q">Kde se objekt nachází?</h3>
            <p class="leadform__hint">Ověříme dostupnost a regionální dotace.</p>
            <div class="field">
              <label for="lf-plz">PSČ</label>
              <input id="lf-plz" inputmode="numeric" maxlength="5" placeholder="např. 67098" value="${state.plz}">
            </div>
            <div class="leadform__nav">
              <button class="leadform__back">${ic.back} Zpět</button>
              <button class="btn btn--primary" data-next disabled>Pokračovat ${ic.arr}</button>
            </div>
          </div>`;
        case 4: return `
          <div class="leadform__step active">
            <h3 class="leadform__q">Vaše kontaktní údaje</h3>
            <p class="leadform__hint">Ozveme se do jednoho pracovního dne — nezávazně.</p>
            <div class="field"><label for="lf-name">Jméno a příjmení</label><input id="lf-name" placeholder="Jan Novák" value="${state.name}"></div>
            <div class="field-row">
              <div class="field"><label for="lf-email">E-mail</label><input id="lf-email" type="email" placeholder="vas@email.cz" value="${state.email}"></div>
              <div class="field"><label for="lf-tel">Telefon</label><input id="lf-tel" type="tel" placeholder="+420 …" value="${state.tel}"></div>
            </div>
            <div class="field"><label for="lf-msg">Zpráva (volitelné)</label><textarea id="lf-msg" rows="2" placeholder="Co bychom měli vědět?">${state.msg}</textarea></div>
            <label class="lf-gdpr"><input id="lf-gdpr" type="checkbox" ${state.gdpr ? "checked" : ""}> <span>Souhlasím se zpracováním osobních údajů za účelem vyřízení poptávky.</span></label>
            <div class="leadform__nav">
              <button class="leadform__back">${ic.back} Zpět</button>
              <button class="btn btn--primary" data-submit disabled>Odeslat žádost ${ic.arr}</button>
            </div>
          </div>`;
        default: return `
          <div class="leadform__step active leadform__done">
            <div class="check">${ic.check}</div>
            <h3 class="leadform__q" style="text-align:center">Děkujeme, ${state.name.split(" ")[0] || "jsme na tom"}!</h3>
            <p class="leadform__hint" style="text-align:center;max-width:44ch;margin-inline:auto">
              Vaše žádost o <b>${state.zajem}</b> je u nás. Energetický poradce se vám ozve do <b>24 hodin</b>. Konzultace je bezplatná a nezávazná.
            </p>
            <div style="text-align:center;margin-top:8px">
              <a class="btn btn--ghost" href="index.html">Zpět na úvod</a>
            </div>
          </div>`;
      }
    }

    function validStep() {
      switch (step) {
        case 0: return !!state.zajem;
        case 1: return !!state.budova;
        case 2: return !!state.topeni;
        case 3: return /^\d{3,5}$/.test(state.plz);
        case 4: return state.name.trim().length > 1 && /^\S+@\S+\.\S+$/.test(state.email) && state.gdpr;
        default: return true;
      }
    }

    function refreshNext() {
      const next = host.querySelector("[data-next],[data-submit]");
      if (next) next.disabled = !validStep();
    }

    function wire() {
      host.querySelectorAll(".opt").forEach(b => {
        const g = b.dataset.group;
        if (state[g] === b.dataset.val) b.classList.add("selected");
        b.addEventListener("click", () => {
          host.querySelectorAll(`.opt[data-group="${g}"]`).forEach(x => x.classList.remove("selected"));
          b.classList.add("selected");
          state[g] = b.dataset.val;
          refreshNext();
        });
      });
      const bindInput = (id, key, fn) => {
        const el = host.querySelector(id);
        if (el) el.addEventListener("input", () => { state[key] = el.value; if (fn) fn(); refreshNext(); });
      };
      bindInput("#lf-plz", "plz", () => {
        const el = host.querySelector("#lf-plz"); el.value = el.value.replace(/\D/g, "").slice(0,5); state.plz = el.value;
      });
      bindInput("#lf-name", "name");
      bindInput("#lf-email", "email");
      bindInput("#lf-tel", "tel");
      bindInput("#lf-msg", "msg");
      const gdpr = host.querySelector("#lf-gdpr");
      if (gdpr) gdpr.addEventListener("change", () => { state.gdpr = gdpr.checked; refreshNext(); });

      const back = host.querySelector(".leadform__back");
      if (back && !back.hidden) back.addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
      const next = host.querySelector("[data-next]");
      if (next) next.addEventListener("click", () => { if (validStep()) { step++; render(); } });
      const submit = host.querySelector("[data-submit]");
      if (submit) submit.addEventListener("click", () => { if (validStep()) { step = TOTAL; render(); } });

      refreshNext();
      host.querySelectorAll("input").forEach(inp => inp.addEventListener("keydown", e => {
        if (e.key === "Enter") { e.preventDefault(); const n = host.querySelector("[data-next],[data-submit]"); if (n && !n.disabled) n.click(); }
      }));
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-leadform]").forEach(build);
  });
})();
