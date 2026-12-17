
/* CONFLUENCIA VIRTUOSA
   Museo histórico digital
   Interactividad de las piezas
*/

document.addEventListener("DOMContentLoaded", () => {

    // Desplazamiento suave
    document.documentElement.style.scrollBehavior = "smooth";

    // Crear visor de piezas
    const visor = document.createElement("dialog");
    visor.className = "visor-museo";

    visor.innerHTML = `
        <button class="cerrar-visor"
                aria-label="Cerrar visor">×</button>

        <div class="pieza-ampliada">
            <img alt="">
        </div>

        <div class="controles-visor">
            <button data-zoom="menos">−</button>
            <button data-zoom="reiniciar">Restablecer</button>
            <button data-zoom="mas">+</button>
        </div>
    `;

    document.body.appendChild(visor);

    const imagenVisor = visor.querySelector("img");
    let escala = 1;
    let imagenOriginal = null;

    function actualizarZoom() {
        imagenVisor.style.transform = `scale(${escala})`;
    }

    // Activar las imágenes de la exposición
    document.querySelectorAll("img").forEach(imagen => {

        if (visor.contains(imagen)) return;

        imagen.classList.add("pieza-interactiva");
        imagen.tabIndex = 0;
        imagen.setAttribute("role", "button");

        function abrirPieza() {

            imagenOriginal = imagen;
            imagenVisor.src = imagen.currentSrc || imagen.src;
            imagenVisor.alt = imagen.alt;
            escala = 1;

            actualizarZoom();

            visor.showModal();
            document.body.style.overflow = "hidden";

            imagenVisor.animate(
                [
                    {
                        transform: "scale(0.75)",
                        opacity: 0
                    },
                    {
                        transform: "scale(1)",
                        opacity: 1
                    }
                ],
                {
                    duration: 500,
                    easing: "cubic-bezier(0.22, 1, 0.36, 1)"
                }
            );
        }

        imagen.addEventListener("click", abrirPieza);

        imagen.addEventListener("keydown", evento => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                abrirPieza();
            }
        });

    });

    // Controles de acercamiento
    visor.querySelectorAll("[data-zoom]").forEach(boton => {

        boton.addEventListener("click", () => {

            const accion = boton.dataset.zoom;

            if (accion === "mas") {
                escala = Math.min(escala + 0.25, 4);
            }

            if (accion === "menos") {
                escala = Math.max(escala - 0.25, 1);
            }

            if (accion === "reiniciar") {
                escala = 1;
            }

            actualizarZoom();
        });

    });

    // Cerrar visor
    visor.querySelector(".cerrar-visor")
        .addEventListener("click", () => visor.close());

    visor.addEventListener("click", evento => {
        if (evento.target === visor) visor.close();
    });

    visor.addEventListener("close", () => {
        document.body.style.overflow = "";

        if (imagenOriginal) {
            imagenOriginal.focus({ preventScroll: true });
        }
    });

});
