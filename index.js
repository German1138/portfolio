// Cada idioma es una página: / (español) y /en/ (inglés). Los textos que
// cambian llevan la misma clave data-i18n en las dos.
const pages = { es: "/", en: "/en/" };
const langButtons = document.querySelectorAll("[data-lang]");

async function setLanguage(lang) {
  const response = await fetch(pages[lang]);
  if (!response.ok) throw new Error(response.status);
  const page = new DOMParser().parseFromString(
    await response.text(),
    "text/html",
  );

  for (const el of document.querySelectorAll("[data-i18n]")) {
    const source = page.querySelector(`[data-i18n="${el.dataset.i18n}"]`);
    const attr = el.dataset.i18nAttr;
    if (attr) el.setAttribute(attr, source.getAttribute(attr));
    else el.textContent = source.textContent;
  }
  for (const button of langButtons) {
    button.setAttribute("aria-pressed", button.dataset.lang === lang);
  }
  document.documentElement.lang = lang;
  history.replaceState(null, "", pages[lang]);
}

for (const button of langButtons) {
  button.addEventListener("click", () => {
    const { lang } = button.dataset;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // Almacenamiento bloqueado: el cambio vale solo para esta visita
    }
    // Si falla el cambio sin recarga, se navega a la página del idioma
    setLanguage(lang).catch(() => location.assign(pages[lang]));
  });
}

try {
  if (
    document.documentElement.lang === "es" &&
    localStorage.getItem("lang") === "en"
  ) {
    location.replace(pages.en + location.hash);
  }
} catch {
  // Almacenamiento bloqueado: queda el idioma de la URL
}
