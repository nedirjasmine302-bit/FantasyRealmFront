import Route from "./Route.js";
import { allRoutes, websiteName } from "./allRoutes.js";

const route404 = new Route("404", "Page introuvable", "/pages/404.html", "/assets/js/src/legal.js");

// Fonction pour récupérer la route correspondant à une URL donnée
const getRouteByUrl = (url) => {
    let currentRoute = null;
  allRoutes.forEach((element) => {
    if (element.url == url) {
      currentRoute = element;
    }
  });
  if (currentRoute != null) {
    return currentRoute;
  } else {
    return route404;
  }
};

// Fonction pour charger le contenu de la page en fonction de la route actuelle
const LoadContentPage = async () => {
  const path = window.location.pathname;
  const actualRoute = getRouteByUrl(path);

  const html = await fetch(actualRoute.pathHtml + "?v=" + Date.now()).then((data) => data.text());
  document.getElementById("main-page").innerHTML = html;

  if (actualRoute.pathJS != "") {
    var scriptTag = document.createElement("script");
    scriptTag.type = "module";
    scriptTag.src = actualRoute.pathJS + "?v=" + Date.now();
    document.body.appendChild(scriptTag);
  }
  document.title = actualRoute.title + " - " + websiteName;
};

// Gestion des clics sur les liens pour la navigation interne
document.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;

  const link = event.target.closest("a");
  if (!link) return;

  const href = link.getAttribute("href");
  if (!href || !href.startsWith("/")) return;

  event.preventDefault();
  window.history.pushState({}, "", href);
  LoadContentPage();
});

// Gestion du retour / avancer dans l'historique du navigateur
window.onpopstate = LoadContentPage;

// Chargement du contenu de la page au chargement initial
LoadContentPage();
