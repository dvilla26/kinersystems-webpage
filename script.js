(() => {
  const STORAGE_KEY = "kinersystems-lang";

  const copy = {
    es: {
      title: "KINER Systems — En construcción · Próximamente",
      description:
        "KINER Systems — Análisis y Diseño Inteligente. Sitio en construcción, próximamente en kinersystems.com.",
      tagline: "Análisis y Diseño Inteligente",
      statusKicker: "ESTADO DEL SITIO",
      statusMain: "EN CONSTRUCCIÓN",
      statusSub: "PRÓXIMAMENTE",
      footerTag: "Análisis y Diseño Inteligente",
    },
    en: {
      title: "KINER Systems — Under Construction · Coming Soon",
      description:
        "KINER Systems — Smart Analysis and Design. Site under construction, coming soon at kinersystems.com.",
      tagline: "Smart Analysis and Design",
      statusKicker: "SITE STATUS",
      statusMain: "UNDER CONSTRUCTION",
      statusSub: "COMING SOON",
      footerTag: "Smart Analysis and Design",
    },
  };

  const buttons = document.querySelectorAll(".lang-btn");
  const nodes = document.querySelectorAll("[data-i18n]");
  const metaDesc = document.querySelector('meta[name="description"]');
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function applyLanguage(lang) {
    const selected = copy[lang] ? lang : "es";
    const dict = copy[selected];

    document.documentElement.lang = selected;
    document.title = dict.title;
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.description);
    }

    nodes.forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key && dict[key]) {
        node.textContent = dict[key];
      }
    });

    buttons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === selected;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem(STORAGE_KEY, selected);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  }

  function getInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en") {
        return saved;
      }
    } catch {
      // Ignore storage errors.
    }
    const browserLang = (navigator.language || "es").toLowerCase();
    return browserLang.startsWith("en") ? "en" : "es";
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) {
        applyLanguage(lang);
      }
    });
  });

  applyLanguage(getInitialLanguage());
})();
