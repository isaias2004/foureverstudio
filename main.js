// CONFIGURACIÓN: reemplazá el número por el WhatsApp del estudio.
// Formato internacional sin +, espacios ni guiones. Ejemplo Argentina: 54911XXXXXXXX
const WHATSAPP_NUMBER = "54911XXXXXXXX";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    });
  });
}

const contactLink = document.querySelector("#contact-link");
const serviceLinks = document.querySelectorAll("[data-service]");

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

if (contactLink) {
  contactLink.href = whatsappUrl(
    "Hola, quisiera recibir información sobre las invitaciones digitales de Fourever Studio."
  );
}

serviceLinks.forEach((link) => {
  link.href = whatsappUrl(
    `Hola, quisiera consultar por el servicio ${link.dataset.service} de Fourever Studio.`
  );
  link.target = "_blank";
  link.rel = "noopener";
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
