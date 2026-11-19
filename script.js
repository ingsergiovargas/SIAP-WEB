/* ==========================================
   SIAP - SISTEMA INTELIGENTE DE ASISTENCIA POLICIAL
   Archivo principal: script.js
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("================================");
    console.log("SIAP - SISTEMA INICIADO");
    console.log("Todos los elementos están cargados");
    console.log("================================");


    // ==========================================
    // 1. SELECCIÓN DE ELEMENTOS HTML
    // ==========================================

    const botonIPH = document.getElementById("btn-iph");
    const botonWhatsApp = document.getElementById("btn-whatsapp");
    const botonGaleria = document.querySelector(".btn-galeria");
    const seccionGaleria = document.querySelector(".galeria");
    const tituloGaleria = document.querySelector(".galeria-titulo h2");
const moduloIPH = document.querySelector(".modulo-iph");

    // ==========================================
    // 2. MÓDULO IPH INTELIGENTE
    // ==========================================
if (botonIPH && moduloIPH) {

    botonIPH.addEventListener("click", function (event) {

        event.preventDefault();
        moduloIPH.classList.add("activo");
document.body.classList.add("iph-abierto");
        moduloIPH.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}


    // ==========================================
    // 3. PLANTILLAS INTELIGENTES WHATSAPP
    // ==========================================

    if (botonWhatsApp) {

        botonWhatsApp.addEventListener("click", function () {

            console.log("Acceso seleccionado: WhatsApp");

            alert("Bienvenido al módulo de PLANTILLAS INTELIGENTES WHATSAPP.");

        });

    }


    // ==========================================
    // 4. NAVEGACIÓN A LA GALERÍA
    // ==========================================

    if (botonGaleria && seccionGaleria) {

        botonGaleria.addEventListener("click", function (event) {

            event.preventDefault();

            seccionGaleria.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }


    // ==========================================
    // 5. TÍTULO DE LA GALERÍA
    // ==========================================

    if (tituloGaleria) {

        tituloGaleria.textContent = "GALERÍA DE ACTIVIDADES SIAP";

    }


    // ==========================================
    // 6. ANIMACIÓN DE DESPLAZAMIENTO
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(function (enlace) {

        enlace.addEventListener("click", function (event) {

            const destino = enlace.getAttribute("href");

            if (!destino || destino === "#") {
                return;
            }

            const seccion = document.querySelector(destino);

            if (seccion) {

                event.preventDefault();

                seccion.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

// ==========================================
    // 7. VIDEOS DE OPERATIVO DRAGÓN
    // ==========================================

    const botonVideos = document.getElementById("btn-operativo-videos");
    const modalVideos = document.getElementById("modal-videos");
    const cerrarVideos = document.getElementById("cerrar-videos");
const botonDragonVideo = document.getElementById("btn-dragon-video");
    if (botonVideos && modalVideos && cerrarVideos) {

        const videos = modalVideos.querySelectorAll("video");
const reproductor = videos[0];
const fuenteVideo = reproductor.querySelector("source");
   botonVideos.addEventListener("click", function (event) {

    event.preventDefault();

    fuenteVideo.src = "videos/video1.mp4";
    reproductor.load();

    modalVideos.classList.add("activo");

});
// BOTÓN DEL DRAGÓN: ABRIR SEGUNDO VIDEO
if (botonDragonVideo) {

    botonDragonVideo.addEventListener("click", function () {

        fuenteVideo.src = "videos/video2.mp4";
        reproductor.load();

        modalVideos.classList.add("activo");

    });

}
     function cerrarModalVideos() {

    modalVideos.classList.remove("activo");

    videos.forEach(function (video) {
        video.pause();
        video.currentTime = 0;
    });

}

        cerrarVideos.addEventListener("click", cerrarModalVideos);

        // Cerrar al hacer clic fuera del contenido
        modalVideos.addEventListener("click", function (event) {

            if (event.target === modalVideos) {
                cerrarModalVideos();
            }

        });

        // Cerrar con la tecla Escape
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape" && modalVideos.classList.contains("activo")) {
                cerrarModalVideos();
            }

        });

    }
    // ==========================================
    // 7. CONFIRMACIÓN FINAL
    // ==========================================

    console.log("Módulo IPH preparado");
    console.log("Módulo WhatsApp preparado");
    console.log("Navegación preparada");
    console.log("Galería preparada");

    console.log("SIAP está listo.");

});