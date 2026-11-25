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
const botonPlantillas = document.getElementById("btn-plantillas");
const moduloPlantillas = document.getElementById("plantillas");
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
// REGRESAR DEL MÓDULO IPH AL INICIO
const botonRegresarIPH = document.getElementById("btn-regresar-iph");

if (botonRegresarIPH) {
    botonRegresarIPH.addEventListener("click", function () {
        moduloIPH.classList.remove("activo");
        document.body.classList.remove("iph-abierto");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
   }
    // 3. APERTURA DEL MÓDULO PLANTILLAS
if (botonPlantillas && moduloPlantillas) {
    botonPlantillas.addEventListener("click", function (event) {
        event.preventDefault();

        moduloPlantillas.classList.add("activo");
        document.body.classList.add("plantillas-abierto");

        moduloPlantillas.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

// REGRESAR DEL MÓDULO PLANTILLAS AL INICIO
const botonRegresarPlantillas = document.getElementById("btn-regresar-plantillas");

if (botonRegresarPlantillas && moduloPlantillas) {
    botonRegresarPlantillas.addEventListener("click", function () {
        moduloPlantillas.classList.remove("activo");
        document.body.classList.remove("plantillas-abierto");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


    // ==========================================
    // 3. PLANTILLAS INTELIGENTES WHATSAPP
    // ==========================================

   // 3. APERTURA DEL MÓDULO PLANTILLAS

if (botonWhatsApp && moduloPlantillas) {

    botonWhatsApp.addEventListener("click", function (event) {

        event.preventDefault();

        moduloPlantillas.classList.add("activo");

        document.body.classList.add("plantillas-abierto");

        moduloPlantillas.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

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
// 6.5 GALERÍA COMPLETA
if (botonGaleria) {
    botonGaleria.addEventListener("click", function (event) {
        event.preventDefault();
        window.location.href = "galeria.html";
    });
}    // ==========================================
    // 7. CONFIRMACIÓN FINAL
    // ==========================================

    console.log("Módulo IPH preparado");
    console.log("Módulo WhatsApp preparado");
    console.log("Navegación preparada");
    console.log("Galería preparada");

    console.log("SIAP está listo.");

});

// ======================================
// INICIO DE SESIÓN SIAP
// ======================================

const botonAcceso = document.getElementById("btn-acceso");
const modalLogin = document.getElementById("modal-login");
const cerrarLogin = document.getElementById("cerrar-login");
const formularioLogin = document.getElementById("formulario-login");

// Abrir ventana de inicio de sesión
if (botonAcceso && modalLogin) {
    botonAcceso.addEventListener("click", function () {
        modalLogin.classList.add("activo");
    });
}

// Cerrar ventana
if (cerrarLogin && modalLogin) {
    cerrarLogin.addEventListener("click", function () {
        modalLogin.classList.remove("activo");
    });
}

// Validar formulario
if (formularioLogin) {
    formularioLogin.addEventListener("submit", function (event) {
        event.preventDefault();

        const usuario = document.getElementById("usuario-login").value.trim();
        const password = document.getElementById("password-login").value;

        if (usuario && password) {
            alert("Formulario validado. SIAP está listo para conectar la autenticación.");
        }
    });
}
// ======================================
// REGISTRO DE USUARIOS SIAP
// ======================================

const abrirRegistro = document.getElementById("abrir-registro");
const modalRegistro = document.getElementById("modal-registro");
const cerrarRegistro = document.getElementById("cerrar-registro");
const modalLoginRegistro = document.getElementById("modal-login");

if (abrirRegistro && modalRegistro && modalLoginRegistro) {
    abrirRegistro.addEventListener("click", function () {
        modalLoginRegistro.classList.remove("activo");
        modalRegistro.classList.add("activo");
    });
}

if (cerrarRegistro && modalRegistro) {
    cerrarRegistro.addEventListener("click", function () {
        modalRegistro.classList.remove("activo");
    });
}

if (modalRegistro) {
    modalRegistro.addEventListener("click", function (event) {
        if (event.target === modalRegistro) {
            modalRegistro.classList.remove("activo");
        }
        });
    }
// REGISTRO DE USUARIOS SIAP
const formularioRegistro = document.getElementById("formulario-registro");

if (formularioRegistro) {
    formularioRegistro.addEventListener("submit", function (event) {
        event.preventDefault();

        const nombre = document.getElementById("nombre-registro").value.trim();
        const empleado = document.getElementById("empleado-registro").value.trim();
        const correo = document.getElementById("correo-registro").value.trim();
        const password = document.getElementById("password-registro").value;
        const confirmar = document.getElementById("confirmar-registro").value;

        if (password !== confirmar) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        alert("Formulario de registro validado correctamente. La conexión de cuentas todavía está pendiente.");

        formularioRegistro.reset();
        modalRegistro.classList.remove("activo");
        modalLogin.classList.add("activo");
    });
}