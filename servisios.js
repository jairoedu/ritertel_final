// ==================== SERVISIOS.JS ====================
document.addEventListener("DOMContentLoaded", () => {
  console.log("servisios.js cargado ✔");

  // ==================== INFORMACIÓN DE SERVICIOS ====================
  const infoData = {
    // Seguridad Electrónica
    vigilancia: {
      titulo: "Video Vigilancia",
      texto: "Cámaras IP/analógicas de alta resolución, grabación 24/7, almacenamiento local o en la nube y acceso remoto desde móvil/PC.",
      img: "sistema cctv.webp"
    },
    acceso: {
      titulo: "Sistema de Acceso",
      texto: "Control de acceso con tarjetas, huella y reconocimiento facial; integración con horarios, permisos y registros de entrada/salida.",
      img: "sistema de acceso.webp"
    },
    incendios: {
      titulo: "Sistema de Incendios",
      texto: "Detectores ópticos y térmicos, paneles de alarma, sirenas y sistemas de notificación y supresión según normas vigentes.",
      img: "sistema de insendios.webp"
    },
    alarmas: {
      titulo: "Intrusión de Alarma",
      texto: "Paneles de control, sensores de movimiento, detectores de puerta y ventana, sirenas y sistemas de notificación para alertar de posibles intrusiones y garantizar la seguridad.",
      img: "sistema de alarmas .webp"
    },

    // Sistemas Eléctricos
    proyectos: {
      titulo: "Proyectos",
      texto: "Diseño e instalación eléctrica en sistemas eléctricos residenciales, comerciales e industriales con altos estándares de calidad y cumplimiento normativo. Tableros eléctricos y sistemas de control, mantenimiento preventivo y correctivo, instalaciones de puesta a tierra y pararrayos, iluminación arquitectónica e industrial, eficiencia energética y energía solar, proyectos eléctricos y certificados.",
      img: "instalaciones electricas.webp"
    },

    // Aires Acondicionados
    refrigeracion: {
      titulo: "Sistemas de Refrigeración",
      texto: "Soluciones integrales en refrigeración industrial, comercial y residencial. Diseñamos, instalamos y mantenemos sistemas de refrigeración eficientes, seguros y duraderos. Mantenimiento preventivo y correctivo, diseño de proyectos a medida, suministro de repuestos y equipos, optimización energética y automatización.",
      img: "cuartos frios.webp"
    },

    // Networking
    networking: {
      titulo: "Networking",
      texto: "Diseñamos y ejecutamos proyectos de networking que conectan tu empresa con el futuro. Cableado estructurado de redes, instalación y configuración de routers, switches y firewalls, redes inalámbricas (WiFi empresarial), consultoría y mantenimiento preventivo - correctivo, auditoría de redes y optimización de conectividad.",
      img: "networkin1.jpg"
    },
  };

  // ==================== MODAL ====================
  const modal = document.getElementById("infoModal");
  const modalTitle = document.getElementById("modal-title");
  const modalText = document.getElementById("modal-text");
  const modalImg = document.getElementById("modal-img");
  const closeModalBtn = document.querySelector(".close");

  function openModal(key) {
    const data = infoData[key];
    if (!data) return console.warn("Servicio no encontrado:", key);

    modalTitle.textContent = data.titulo;
    modalText.textContent = data.texto;
    modalImg.src = data.img || "";
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "";
  }

  // Abrir modal al hacer clic en los botones
  document.querySelectorAll(".sub-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const key = btn.dataset.service;
      openModal(key);
    });
  });

  // Cerrar modal
  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });

  // ==================== MINI CARRUSEL AUTOMÁTICO ====================
  const carousels = document.querySelectorAll(".card-carousel");

  carousels.forEach(carousel => {
    const images = carousel.querySelectorAll("img");
    let currentIndex = 0;

    if (images.length > 1) {
      setInterval(() => {
        images[currentIndex].classList.remove("active");
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.add("active");
      }, 4000); // cambia cada 4 segundos
    }
  });
});
