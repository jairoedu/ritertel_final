document.addEventListener("DOMContentLoaded", () => {
  console.log("Carrusel de proyectos activo 🔧");

  const carrusel = document.querySelector(".carrusel");
  const tarjetas = document.querySelectorAll(".tarjeta-proyecto");
  const btnPrev = document.querySelector(".prev");
  const btnNext = document.querySelector(".next");

  let currentIndex = 0;

  // ✅ Carrusel con desplazamiento horizontal real
  function updateCarrusel() {
    const offset = currentIndex * -340; // ancho tarjeta + margen
    carrusel.style.transform = `translateX(${offset}px)`;
  }

  btnNext.addEventListener("click", () => {
    if (currentIndex < tarjetas.length - 3) currentIndex++; // muestra 3 visibles aprox
    updateCarrusel();
  });

  btnPrev.addEventListener("click", () => {
    if (currentIndex > 0) currentIndex--;
    updateCarrusel();
  });

  // ✅ Desplazamiento táctil (para móviles)
  let startX = 0;
  carrusel.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });
  carrusel.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) btnNext.click();
    if (endX - startX > 50) btnPrev.click();
  });
});

