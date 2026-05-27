const pages = document.querySelectorAll(".figma-page");
const featureButtons = document.querySelectorAll(".feature");

const pageMap = {
  start: "page-start",
  home: "page-home",
  ask: "page-ask",
  "trip-map": "page-trip-map",
  "trip-list": "page-trip-list",
  "trip-budget": "page-trip-budget",
  personality: "page-personality",
  share: "page-share",
};

function showPage(name) {
  const targetId = pageMap[name] || pageMap.home;
  pages.forEach((page) => {
    page.classList.toggle("active", page.id === targetId);
  });

  featureButtons.forEach((button) => {
    const buttonTarget = button.dataset.go;
    const active =
      buttonTarget === name ||
      (buttonTarget === "trip-map" && name.startsWith("trip-"));
    button.classList.toggle("active", active);
  });
}

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

document.querySelectorAll("[data-trip]").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(`trip-${button.dataset.trip}`);
  });
});

document.querySelectorAll(".vote-option").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("selected");
  });
});
