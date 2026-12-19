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

const form = document.querySelector("form");
let sending = false;

function showStatus(name) {
  for (const message of form.querySelectorAll("[data-status]")) {
    message.hidden = message.dataset.status !== name;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sending) return;
  sending = true;
  showStatus("sending");
  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    const { success } = await response.json();
    if (!response.ok || !success) throw new Error(response.status);
    form.reset();
    showStatus("sent");
  } catch {
    // Lo escrito queda en el formulario para reintentar
    showStatus("failed");
  } finally {
    sending = false;
  }
});
