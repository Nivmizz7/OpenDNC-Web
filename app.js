const TRANSLATIONS = {
  fr: {
    tagline: "Gestion & transfert RS-232 de programmes d'usinage pour commandes numériques",
    lang_label: "Langue :",
    nav_about: "Présentation",
    nav_download: "Téléchargement",
    nav_features: "Fonctionnalités",
    nav_req: "Configuration",
    marquee: "*** OpenDNC pour atelier CNC — Fonctionne hors ligne sur Windows — Copie vérifiée SHA-256 & Drip-Feed RS-232 ***",
    side_menu: "Navigation",
    side_info: "Infos rapides",
    side_info_text: "Conçu pour les PC d'atelier sous Windows 10/11, sans connexion Internet requise.",
    side_note: "Astuce : utilisez OpenDNC-COM-Tester avec com0com pour tester le Drip-Feed sans machine !",
    about_title: "Présentation d'OpenDNC",
    about_p1: "<strong>OpenDNC</strong> est un logiciel Windows simple et robuste destiné au chargement sécurisé et au transfert série (RS-232) de programmes G-code / ISO vers des machines-outils à commande numérique.",
    about_p2: "Chaque programme sélectionné sur le NAS est copié localement avec vérification d'empreinte <strong>SHA-256</strong>, puis peut être envoyé ou exécuté en mode <strong>Drip-Feed (continu)</strong> ligne par ligne sur les machines ayant peu de mémoire vive interne.",
    dl_title: "Téléchargement",
    dl_col_soft: "Logiciel",
    dl_col_desc: "Description",
    dl_col_link: "Lien",
    dl_opendnc_desc: "Installateur Windows autonome (.exe) + empreinte SHA-256 pour PC d'atelier.",
    dl_tester_desc: "Simulateur de réception CNC portable (.exe) avec buffer et contrôle XON/XOFF.",
    dl_btn: "Télécharger (.exe)",
    dl_btn_portable: "Télécharger (Portable)",
    dl_hint: "Chaque release GitHub inclut son empreinte de vérification SHA-256.",
    feat_title: "Fonctionnalités principales",
    feat_1: "Exploration des programmes sur NAS avec recherche rapide et filtrage par extension (.NC, .ISO, .TXT...).",
    feat_2: "Copie locale sécurisée avec double contrôle SHA-256 et conservation du programme actif en cas d'erreur.",
    feat_3: "Visualiseur ISO en lecture seule avec numéros de ligne et recherche intégrée.",
    feat_4: "Transfert RS-232 complet et mode Drip-Feed (flux continu) avec détection automatique du port COM.",
    feat_5: "Interface rétro Windows 98 / 2000 lisible, rapide et sans fioritures.",
    req_title: "Configuration requise",
    req_os_lbl: "Système",
    req_port_lbl: "Liaison machine",
    req_port_val: "Port série RS-232 natif ou adaptateur USB-Série (FTDI / CH340 / Prolific)",
    req_net_lbl: "Réseau",
    req_net_val: "Optionnel (accès NAS local uniquement, aucune connexion Internet requise)",
    footer_left: "OpenDNC · Site statique compatible hors ligne",
    footer_right: "Optimisé pour 1024×768 · Style 2000"
  },
  en: {
    tagline: "RS-232 CNC program management & drip-feed transfer software",
    lang_label: "Language:",
    nav_about: "Overview",
    nav_download: "Download",
    nav_features: "Features",
    nav_req: "Requirements",
    marquee: "*** OpenDNC for CNC workshops — Runs offline on Windows — SHA-256 verified copy & RS-232 Drip-Feed ***",
    side_menu: "Navigation",
    side_info: "Quick Info",
    side_info_text: "Built for shop-floor Windows 10/11 PCs, with no Internet connection required.",
    side_note: "Tip: use OpenDNC-COM-Tester with com0com to test Drip-Feed without a real machine!",
    about_title: "About OpenDNC",
    about_p1: "<strong>OpenDNC</strong> is a straightforward, reliable Windows utility for safely staging and transferring G-code / ISO machining programs over RS-232 to CNC machines.",
    about_p2: "Every program selected from the NAS is copied locally with <strong>SHA-256</strong> verification, then sent or streamed line by line in <strong>Drip-Feed</strong> mode for older controllers with limited internal RAM.",
    dl_title: "Download",
    dl_col_soft: "Software",
    dl_col_desc: "Description",
    dl_col_link: "Link",
    dl_opendnc_desc: "Standalone Windows installer (.exe) + SHA-256 checksum for shop-floor PCs.",
    dl_tester_desc: "Portable CNC receiver simulator (.exe) with buffer & XON/XOFF flow control.",
    dl_btn: "Download (.exe)",
    dl_btn_portable: "Download (Portable)",
    dl_hint: "Each GitHub release includes its SHA-256 verification checksum.",
    feat_title: "Key Features",
    feat_1: "Browse NAS program folders with instant search and extension filtering (.NC, .ISO, .TXT...).",
    feat_2: "Safe local staging with SHA-256 verification, preserving the previous active program on failure.",
    feat_3: "Read-only ISO / G-code viewer with line numbers and built-in text search.",
    feat_4: "Full RS-232 transfer and continuous Drip-Feed mode with COM port auto-detection.",
    feat_5: "Clean, fast Windows 98 / 2000s retro interface designed for workshop readability.",
    req_title: "System Requirements",
    req_os_lbl: "Operating System",
    req_port_lbl: "Machine Link",
    req_port_val: "Native RS-232 COM port or USB-to-Serial adapter (FTDI / CH340 / Prolific)",
    req_net_lbl: "Network",
    req_net_val: "Optional (local NAS access only, no Internet connection required)",
    footer_left: "OpenDNC · Offline-ready static website",
    footer_right: "Best viewed in 1024×768 · 2000s Style"
  }
};

function setLang(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  const btnFr = document.getElementById("btn-fr");
  const btnEn = document.getElementById("btn-en");
  if (btnFr && btnEn) {
    btnFr.classList.toggle("active-lang", lang === "fr");
    btnEn.classList.toggle("active-lang", lang === "en");
  }
  try {
    localStorage.setItem("opendnc_web_lang", lang);
  } catch (_) {}
}

(function init() {
  let saved = "fr";
  try {
    saved = localStorage.getItem("opendnc_web_lang") || "fr";
  } catch (_) {}
  setLang(saved);
})();
