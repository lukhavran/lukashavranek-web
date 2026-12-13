// Texty společných částí webu (hlavička, patička, base) v češtině a angličtině.
// V šablonách: {% set T = i18n[lang] %} a pak {{ T.footer_tagline }} apod.
//
// "pairs" spojuje českou a anglickou verzi téže stránky. Podle toho se zobrazí přepínač
// jazyka a odkazy hreflang. Stránka bez protějšku (např. epizoda podcastu) přepíná
// na úvodní stránku druhého jazyka.
const pairs = {
  "/": "/en/",
  "/o-mne/": "/en/about/",
  "/nabidka-skoleni/": "/en/training/",
  "/moderovani/": "/en/hosting/",
  "/v-mediich/": "/en/media/",
  "/blog/": "/en/blog/",
  "/podcast/": "/en/podcast/",
  "/kontakt/": "/en/contact/",
  "/ochrana-osobnich-udaju/": "/en/privacy/",
};

const alt = {};
for (const [cs, en] of Object.entries(pairs)) {
  alt[cs] = en;
  alt[en] = cs;
}

module.exports = {
  pairs,
  alt,
  cs: {
    locale: "cs_CZ",
    skip: "Přeskočit na obsah",
    to_top: "Zpět nahoru",
    nav_label: "Hlavní navigace",
    home_label: "Lukáš Havránek — úvodní stránka",
    menu_open: "Otevřít menu",
    lang_label: "Jazyk",
    switch_label: "EN",
    switch_lang: "en",
    switch_title: "English version",
    switch_home: "/en/",
    nav: [
      { key: "home", href: "", label: "Home" },
      { key: "o-mne", href: "o-mne/", label: "O mně" },
      { key: "nabidka", href: "nabidka-skoleni/", label: "Nabídka školení" },
      { key: "moderovani", href: "moderovani/", label: "Moderování" },
      { key: "media", href: "v-mediich/", label: "V médiích" },
      { key: "blog", href: "blog/", label: "Blog" },
      { key: "podcast", href: "podcast/", label: "Podcast" },
      { key: "kontakt", href: "kontakt/", label: "Kontakt", cta: true },
    ],
    footer_tagline: "Fokus a energie pro práci v digitální době. Přednášky, webináře, workshopy a akademie pro firmy.",
    footer_nav: "Navigace",
    footer_contact: "Kontakt",
    footer_wa: "WhatsApp skupina: tipy a zdroje",
    wa_aria: "WhatsApp skupina",
    billing: "Fakturační údaje",
    billing_html:
      "Ing. Lukáš Havránek · IČO: 74769286 · DIČ: CZ8709206000<br>\n          Erenburgova 204/3, 779 00 Olomouc · plátce DPH<br>\n          Zapsán v živnostenském rejstříku<br><br>\n          GrowJOB s.r.o. · IČ: 28310888 · DIČ: CZ28310888<br>\n          Šumavská 416/15, 602 00 Brno<br>\n          Zapsaná v obchodním rejstříku vedeném Krajským soudem v Brně, oddíl C, vložka 60453",
    copyright: "© 2026 Lukáš Havránek. Všechna práva vyhrazena.",
    privacy: { href: "ochrana-osobnich-udaju/", label: "Ochrana osobních údajů" },
    growjob_line: "Patnáct let ve spolupráci s GrowJOB s.r.o.",
  },
  en: {
    locale: "en_US",
    skip: "Skip to content",
    to_top: "Back to top",
    nav_label: "Main navigation",
    home_label: "Lukáš Havránek — home page",
    menu_open: "Open menu",
    lang_label: "Language",
    switch_label: "CZ",
    switch_lang: "cs",
    switch_title: "Česká verze",
    switch_home: "/",
    nav: [
      { key: "home", href: "en/", label: "Home" },
      { key: "o-mne", href: "en/about/", label: "About" },
      { key: "nabidka", href: "en/training/", label: "Training" },
      { key: "moderovani", href: "en/hosting/", label: "Event Hosting" },
      { key: "media", href: "en/media/", label: "Media" },
      { key: "blog", href: "en/blog/", label: "Blog" },
      { key: "podcast", href: "en/podcast/", label: "Podcast" },
      { key: "kontakt", href: "en/contact/", label: "Contact", cta: true },
    ],
    footer_tagline: "Focus and energy for work in the digital age. Talks, webinars, workshops and academies for companies.",
    footer_nav: "Navigation",
    footer_contact: "Contact",
    footer_wa: "",
    wa_aria: "",
    billing: "Billing details",
    billing_html:
      "Ing. Lukáš Havránek · Company ID (IČO): 74769286 · VAT ID: CZ8709206000<br>\n          Erenburgova 204/3, 779 00 Olomouc, Czech Republic · VAT payer<br>\n          Registered in the Czech Trade Licensing Register<br><br>\n          GrowJOB s.r.o. · Company ID (IČ): 28310888 · VAT ID: CZ28310888<br>\n          Šumavská 416/15, 602 00 Brno, Czech Republic<br>\n          Registered in the Commercial Register kept by the Regional Court in Brno, Section C, File 60453",
    copyright: "© 2026 Lukáš Havránek. All rights reserved.",
    privacy: { href: "en/privacy/", label: "Privacy policy" },
    growjob_line: "Fifteen years of collaboration with GrowJOB s.r.o.",
  },
};
