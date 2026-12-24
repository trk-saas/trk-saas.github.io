const items = [...document.querySelectorAll("[data-t]")];
const images = [...document.querySelectorAll("[data-alt]")];
const buttons = [...document.querySelectorAll("nav button")];
const languages = ["tr", "en", "ru"];
texts.en = {};
for (const item of items) texts.en[item.dataset.t] = item.textContent;
for (const image of images) texts.en[image.dataset.alt] = image.alt;
function show(language) {
  document.documentElement.lang = language;
  for (const item of items) item.textContent = texts[language][item.dataset.t];
  for (const image of images) image.alt = texts[language][image.dataset.alt];
  for (const button of buttons) button.setAttribute("aria-pressed", String(button.lang === language));
}
const wanted = [
  new URLSearchParams(location.search).get("lang"),
  localStorage.getItem("language"),
  ...navigator.languages.map((tag) => tag.slice(0, 2)),
  "en",
];
show(wanted.find((language) => languages.includes(language)));
for (const button of buttons) {
  button.addEventListener("click", () => {
    localStorage.setItem("language", button.lang);
    history.replaceState(null, "", location.pathname + location.hash);
    show(button.lang);
  });
}
