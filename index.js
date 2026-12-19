// El español vive en index.html; acá solo está la traducción al inglés.
const en = {
  description:
    "Portfolio of Germán Courvoisier, full stack web developer: easy-to-use web apps, projects, languages and contact.",
  skip: "Skip to content",
  language: "Language",
  hello: "Hi, I'm",
  intro:
    "I build easy-to-use web apps that solve everyday problems. I believe communication and proactivity are the key to better products.",
  contactMe: "Contact me →",
  resume: "Download resume",
  projects: "Projects",
  technologies: "Technologies",
  sisapp:
    "Online store where you search products, add them to your cart, adjust quantities and check out. Built mobile first and fully responsive.",
  sisappAlt: "SISAPP Store home page: product grid with photo, name and price",
  gaming:
    "Find any video game through the IGDB API and build your personal collection, saved on your device with no account needed.",
  gamingAlt:
    "Gaming Haven Z on three phones: search, saved games collection and game details",
  books:
    "Team-built book e-commerce: catalog with filters and reviews, cart, Stripe payments, Google login and an admin dashboard with stock analytics.",
  travel:
    "Explore every country in the world, create tourist activities for several at once and combine filters and sorting to find what you need.",
  languages: "Languages",
  spanish: "Spanish",
  native: "Native",
  english: "English",
  englishCertificate: "C2 Proficient (EF SET), English certificate",
  italian: "Italian",
  italianCertificate: "A2 Key, Italian certificate",
  contact: "Contact",
  contactIntro:
    "Have a proposal or a question? Send me a message and I will get back to you soon.",
};

const texts = [...document.querySelectorAll("[data-i18n]")].map((el) => {
  const attr = el.dataset.i18nAttr;
  return {
    el,
    attr,
    en: en[el.dataset.i18n],
    es: attr ? el.getAttribute(attr) : el.textContent,
  };
});
const langButtons = document.querySelectorAll("[data-lang]");

function setLanguage(lang) {
  document.documentElement.lang = lang;
  for (const { el, attr, ...text } of texts) {
    if (attr) el.setAttribute(attr, text[lang]);
    else el.textContent = text[lang];
  }
  for (const button of langButtons) {
    button.setAttribute("aria-pressed", button.dataset.lang === lang);
  }
}

for (const button of langButtons) {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try {
      localStorage.setItem("lang", button.dataset.lang);
    } catch {
      // Almacenamiento bloqueado: el cambio vale solo para esta visita
    }
  });
}

try {
  if (localStorage.getItem("lang") === "en") setLanguage("en");
} catch {
  // Almacenamiento bloqueado: queda el español por defecto
}
