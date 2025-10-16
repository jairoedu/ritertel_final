/* ==========================
   CARRUSEL AUTOMÁTICO
========================== */
let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("slides");

  // Ocultar todas las imágenes
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Pasar a la siguiente
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  // Mostrar la imagen actual
  slides[slideIndex - 1].style.display = "block";

  // Cambiar cada 4 segundos (4000ms)
  setTimeout(showSlides, 4000);
}

/*seccion servicios*/
const infoData = {
  vigilancia: {
    titulo: "Video Vigilancia",
    texto: "Sistemas de cámaras de alta resolución con monitoreo remoto y grabación inteligente."
  },
  acceso: {
    titulo: "Sistema de Acceso",
    texto: "Soluciones de control de acceso con tarjetas, biometría y cerraduras electrónicas."
  },
  incendios: {
    titulo: "Sistema de Incendios",
    texto: "Detección temprana y alarmas automáticas para la seguridad de tu entorno."
  },
  iluminacion: {
    titulo: "Iluminación",
    texto: "Instalación de sistemas de iluminación eficiente con control automatizado."
  },
  automatizacion: {
    titulo: "Automatización",
    texto: "Diseño de soluciones eléctricas inteligentes para hogares y empresas."
  },
  "instalacion-aire": {
    titulo: "Instalación de Aires Acondicionados",
    texto: "Montaje profesional de equipos residenciales e industriales."
  },
  "mantenimiento-aire": {
    titulo: "Mantenimiento de Aires Acondicionados",
    texto: "Servicios de mantenimiento preventivo y correctivo de sistemas HVAC."
  },
  redes: {
    titulo: "Redes Estructuradas",
    texto: "Diseño, instalación y configuración de redes LAN y cableado estructurado."
  },
  fibra: {
    titulo: "Fibra Óptica",
    texto: "Tendido, fusión y certificación de enlaces de fibra óptica de alto rendimiento."
  }
};

function mostrarInfo(servicio) {
  const modal = document.getElementById("infoModal");
  const titulo = document.getElementById("tituloInfo");
  const texto = document.getElementById("textoInfo");
  titulo.textContent = infoData[servicio].titulo;
  texto.textContent = infoData[servicio].texto;
  modal.classList.add("mostrar");
}

function cerrarInfo() {
  const modal = document.getElementById("infoModal");
  modal.classList.remove("mostrar");
}

