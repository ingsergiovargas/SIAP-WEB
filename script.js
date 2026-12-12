
document.addEventListener("DOMContentLoaded", function () {

    console.log("================================");
    console.log("SIAP - SISTEMA INICIADO");
    console.log("Todos los elementos están cargados");
    console.log("================================");



    const botonIPH = document.getElementById("btn-iph");
    const botonGaleria = document.querySelector(".btn-galeria");
const moduloGaleria = document.getElementById("modulo-galeria");
const botonRegresarGaleria = document.getElementById("btn-regresar-galeria");
const moduloIPH = document.querySelector(".modulo-iph");
const botonPlantillas = document.getElementById("btn-plantillas");
const moduloPlantillas = document.getElementById("plantillas");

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


if (botonGaleria && moduloGaleria) {
    botonGaleria.addEventListener("click", function (event) {
        event.preventDefault();

        moduloGaleria.classList.add("activo");
        document.body.classList.add("galeria-abierta");

        moduloGaleria.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

if (botonRegresarGaleria && moduloGaleria) {
    botonRegresarGaleria.addEventListener("click", function () {
        moduloGaleria.classList.remove("activo");
        document.body.classList.remove("galeria-abierta");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}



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
        modalVideos.addEventListener("click", function (event) {

            if (event.target === modalVideos) {
                cerrarModalVideos();
            }

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape" && modalVideos.classList.contains("activo")) {
                cerrarModalVideos();
            }

        });
    }

    console.log("Módulo IPH preparado");
    console.log("Módulo WhatsApp preparado");
    console.log("Navegación preparada");
    console.log("Galería preparada");

    console.log("SIAP está listo.");

});


const botonAcceso = document.getElementById("btn-acceso");
const modalLogin = document.getElementById("modal-login");
const cerrarLogin = document.getElementById("cerrar-login");
const formularioLogin = document.getElementById("formulario-login");

if (botonAcceso && modalLogin) {
    botonAcceso.addEventListener("click", function () {

        if (sessionStorage.getItem("siapRol") === "Administrador") {
            sessionStorage.removeItem("siapRol");
            location.reload();
        } else {
            modalLogin.classList.add("activo");
        }

    });
}

if (cerrarLogin && modalLogin) {
    cerrarLogin.addEventListener("click", function () {
        modalLogin.classList.remove("activo");
    });
}

const menuSIAP = document.querySelector("nav ul");

const enlaceAdministracion = document.createElement("li");
enlaceAdministracion.innerHTML =
    '<a href="CRUD/index.html">ADMINISTRACIÓN</a>';

function actualizarAccesoAdmin() {
    const esAdmin =
        sessionStorage.getItem("siapRol") === "Administrador";

    if (esAdmin && menuSIAP) {
        if (!menuSIAP.contains(enlaceAdministracion)) {
            menuSIAP.appendChild(enlaceAdministracion);
        }
        botonAcceso.textContent = "CERRAR SESIÓN";
    } else {
        enlaceAdministracion.remove();
        botonAcceso.textContent = "INICIAR SESIÓN";
    }
}

if (formularioLogin) {
    formularioLogin.addEventListener("submit", function (event) {
        event.preventDefault();

        const usuario = document
            .getElementById("usuario-login").value.trim();

        const password =
            document.getElementById("password-login").value;

        if (
            usuario === "admin@siap.mx" &&
            password === "SIAP2026"
        ) {
            sessionStorage.setItem("siapRol", "Administrador");

            modalLogin.classList.remove("activo");
            formularioLogin.reset();

            actualizarAccesoAdmin();

            alert("Acceso de administrador autorizado. Bienvenido a SIAP.");
        } else {
            alert("Usuario o contraseña incorrectos.");
        }
    });
}

actualizarAccesoAdmin();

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

const formularioRegistro = document.getElementById("formulario-registro");

if (formularioRegistro) {

    formularioRegistro.addEventListener("submit", function(event) {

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

        
        let usuarios = JSON.parse(localStorage.getItem("usuariosSIAP")) || [];

        const duplicado = usuarios.some(usuario =>
            usuario.correo.toLowerCase() === correo.toLowerCase() ||
            usuario.empleado === empleado
        );

        if (duplicado) {
            alert("Este correo o número de empleado ya está registrado.");
            return;
        }

        const nuevaSolicitud = {
            id: Date.now().toString(),
            nombre: nombre,
            empleado: empleado,
            correo: correo,
            rol: "Oficial",
            estado: "Pendiente"
        };

        usuarios.push(nuevaSolicitud);

        localStorage.setItem("usuariosSIAP", JSON.stringify(usuarios));

        alert("Solicitud enviada correctamente. Un supervisor deberá autorizar tu cuenta.");

        formularioRegistro.reset();
        modalRegistro.classList.remove("activo");

    });

}

const visorFotoSIAP = document.getElementById("visor-foto");
const imagenAmpliadaSIAP = document.getElementById("imagen-ampliada");
const cerrarVisorSIAP = document.getElementById("cerrar-visor");

const fotografiasSIAP = document.querySelectorAll(
    ".modulo-galeria .foto-item img"
);

if (visorFotoSIAP && imagenAmpliadaSIAP && cerrarVisorSIAP) {
fotografiasSIAP.forEach(function (foto) {
    foto.style.cursor = "zoom-in";

    foto.addEventListener("click", function () {
        imagenAmpliadaSIAP.src = foto.src;
        imagenAmpliadaSIAP.alt = foto.alt;
        visorFotoSIAP.classList.add("activo");
        document.body.style.overflow = "hidden";
    });
});

cerrarVisorSIAP.addEventListener("click", function () {
    visorFotoSIAP.classList.remove("activo");
    document.body.style.overflow = "";
});

visorFotoSIAP.addEventListener("click", function (event) {
    if (event.target === visorFotoSIAP) {
        visorFotoSIAP.classList.remove("activo");
        document.body.style.overflow = "";
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        visorFotoSIAP.classList.remove("activo");
        document.body.style.overflow = "";
    }
});
}


document.addEventListener("DOMContentLoaded", function () {
    const API_IA_URL = "https://siap-iph-api.onrender.com/api/iph/generate";

    const botonGenerar = document.getElementById("generar-narrativa-iph");
    const botonCopiar = document.getElementById("copiar-narrativa-iph");
    const salida = document.getElementById("narrativa-iph");
    const estado = document.getElementById("estado-ia-iph");

    if (!botonGenerar || !salida || !estado) return;

    const obtenerValor = (id) => {
        const elemento = document.getElementById(id);
        return elemento ? elemento.value.trim() : "";
    };

    botonGenerar.addEventListener("click", async function () {
        const datos = {
            folio: obtenerValor("folio"),
            fecha: obtenerValor("fecha"),
            hora: obtenerValor("hora"),
            tipo: obtenerValor("tipo"),
            dependencia: obtenerValor("dependencia"),
            municipio: obtenerValor("municipio"),
            lugar: obtenerValor("lugar"),
            unidad: obtenerValor("unidad"),
            mando: obtenerValor("mando"),
            cargo: obtenerValor("cargo"),
            personal: obtenerValor("personal"),
            descripcion: obtenerValor("descripcion"),
            acciones: obtenerValor("acciones"),
            resultados: obtenerValor("resultados")
        };

        const obligatorios = [
            ["fecha", "Fecha"],
            ["tipo", "Tipo de intervención"],
            ["municipio", "Municipio"],
            ["lugar", "Lugar"],
            ["unidad", "Unidad"],
            ["personal", "Personal participante"],
            ["descripcion", "Descripción inicial"],
            ["acciones", "Acciones realizadas"],
            ["resultados", "Resultados"]
        ];

        const faltantes = obligatorios
            .filter(([campo]) => !datos[campo])
            .map(([, etiqueta]) => etiqueta);

        if (faltantes.length) {
            estado.textContent = "Completa los campos obligatorios: " + faltantes.join(", ");
            return;
        }

        if (API_IA_URL.includes("TU-SERVIDOR")) {
            estado.textContent = "Falta configurar la dirección pública del servidor de IA.";
            return;
        }

        botonGenerar.disabled = true;
        botonGenerar.textContent = "GENERANDO NARRATIVA...";
        estado.textContent = "SIAP está organizando la información. Espera un momento...";

        try {
            const respuesta = await fetch(API_IA_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json().catch(() => ({}));

            if (!respuesta.ok) {
                throw new Error(resultado.error || "No fue posible generar la narrativa.");
            }

            if (!resultado.narrativa) {
                throw new Error("El servidor respondió sin contenido de narrativa.");
            }

            salida.value = resultado.narrativa;
            estado.textContent = "Narrativa generada. Revísala y corrige cualquier dato antes de usarla.";
            salida.scrollIntoView({ behavior: "smooth", block: "center" });
        } catch (error) {
            estado.textContent = "No se pudo conectar con la IA: " + error.message;
        } finally {
            botonGenerar.disabled = false;
            botonGenerar.textContent = "✨ GENERAR NARRATIVA CON IA";
        }
    });

    if (botonCopiar) {
        botonCopiar.addEventListener("click", async function () {
            if (!salida.value.trim()) {
                estado.textContent = "Primero genera o escribe una narrativa.";
                return;
            }
            try {
                await navigator.clipboard.writeText(salida.value);
                estado.textContent = "Narrativa copiada.";
            } catch {
                salida.focus();
                salida.select();
                estado.textContent = "Selecciona y copia la narrativa manualmente.";
            }
        });
    }
});
