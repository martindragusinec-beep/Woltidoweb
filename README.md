# Woltido — webové stránky

Statický web (HTML/CSS/JS), plně responzivní, bez build-procesu. Stačí nahrát na libovolný hosting nebo otevřít `index.html` v prohlížeči.

## Struktura
```
woltido-web/
├── index.html                 Úvodní stránka
├── tepelna-cerpadla.html      Rozcestník — tepelná čerpadla
│   ├── tc-poradenstvi.html    Poradenství & výpočet
│   ├── tc-vymena-kotle.html   Výměna kotle
│   ├── tc-balicky.html        Balíčky & fixní ceny
│   └── tc-kombinace-fve.html  Kombinace s fotovoltaikou
├── fotovoltaika.html          Rozcestník — fotovoltaika
│   ├── fv-domacnosti.html     Pro domácnosti
│   ├── fv-baterie.html        Bateriové úložiště
│   ├── fv-kombinace-tc.html   Kombinace s tepelným čerpadlem
│   └── fv-firmy.html          Pro firmy
├── ai-rizeni.html             Rozcestník — AI & řízení
│   ├── ai-uspory.html         Jak AI šetří
│   └── ai-aplikace.html       Mobilní aplikace
├── radce.html                 Rádce / blog
│   ├── radce-vyber-tc.html    Článek
│   └── radce-tc-vs-plyn.html  Článek
├── solar-rechner.html         Interaktivní kalkulačka
├── kontakt.html               Kontakt + vícekrokový formulář
├── impressum.html             Impressum
├── ochrana-udaju.html         Ochrana osobních údajů (GDPR)
├── obchodni-podminky.html     Obchodní podmínky
└── assets/
    ├── base.css               Tokeny, typografie, tlačítka
    ├── components.css         Hero, sekce, karty, formuláře
    ├── components2.css        Rozšířené komponenty
    ├── header-footer.css      Hlavička, mega menu, patička
    ├── site.js                Hlavička, mega menu, mobil, carousel, animace
    ├── leadform.js            Vícekrokový formulář
    ├── woltido-logo.png       Logo
    ├── hero-home.jpg          Hero fotka
    ├── tc-viessmann.png       Produktová fotka — tepelné čerpadlo
    └── fve-panel.png          Produktová fotka — FV panel

```

## Před spuštěním doplnit / nahradit
- **Orientační čísla** (ceny, úspory, dotace) — označená poznámkou „orientační". Doplnit reálné hodnoty.
- **Recenze** — ukázkové. Nahradit skutečnými ohlasy a fotkami.
- **Impressum** — pole `[doplnit]` (jednatel, HRB, DIČ) a ukázková adresa/e-mail.
- **GDPR a VOP** — vzorové texty; doporučujeme právní revizi.
- **Mapa** na Kontaktu — OpenStreetMap embed s ukázkovými souřadnicemi.
- **Stock fotky** v sekcích se načítají z Unsplash (přes internet). Pro plně offline web je stáhnout lokálně do `assets/` a přepsat cesty.
- **Formuláře** — momentálně demo (bez odeslání na server). Napojit na e-mail / CRM endpoint.

## Fonty
Schibsted Grotesk + Hanken Grotesk (Google Fonts, načítané přes CDN).
