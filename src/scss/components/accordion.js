// Accordéon : chaque bouton ouvre ou ferme son panneau.
// Sans JavaScript, toutes les réponses restent visibles.
export function initAccordions() {
  const buttons = document.querySelectorAll(".accordion__button");

  for (const button of buttons) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));

    // Au chargement : on cache les panneaux fermés
    panel.hidden = button.getAttribute("aria-expanded") !== "true";

    // Au clic (ou Entrée / Espace au clavier) : on inverse l'état
    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
    });
  }
}