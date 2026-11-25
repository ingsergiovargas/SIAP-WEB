// ======================================
// SIAP - ADMINISTRACIÓN DE USUARIOS
// Operaciones CRUD
// ======================================

// 1. Seleccionar elementos HTML

const formulario = document.getElementById("formularioUsuario");
const listaUsuarios = document.getElementById("listaUsuarios");

const totalUsuarios = document.getElementById("totalUsuarios");
const usuariosActivos = document.getElementById("usuariosActivos");
const usuariosInactivos = document.getElementById("usuariosInactivos");

const buscarUsuario = document.getElementById("buscarUsuario");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

// 2. Obtener usuarios almacenados

let usuarios = JSON.parse(localStorage.getItem("usuariosSIAP")) || [];

// 3. Guardar información

function guardarDatos() {
    localStorage.setItem("usuariosSIAP", JSON.stringify(usuarios));
}

// 4. Evitar que los datos ingresados se interpreten como HTML

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);
}

// 5. Mostrar usuarios en la tabla

function mostrarUsuarios(filtro = "") {

    listaUsuarios.innerHTML = "";

    const resultado = usuarios.filter(usuario => {
        const texto = (
            usuario.nombre + " " +
            usuario.empleado + " " +
            usuario.correo + " " +
            usuario.rol
        ).toLowerCase();

        return texto.includes(filtro.toLowerCase());
    });

    if (resultado.length === 0) {
        listaUsuarios.innerHTML = `
            <tr>
                <td colspan="7">No hay usuarios registrados.</td>
            </tr>
        `;
    }

    resultado.forEach(usuario => {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${escaparHTML(usuario.id)}</td>
            <td>${escaparHTML(usuario.nombre)}</td>
            <td>${escaparHTML(usuario.empleado)}</td>
            <td>${escaparHTML(usuario.correo)}</td>
            <td>${escaparHTML(usuario.rol)}</td>
            <td>${escaparHTML(usuario.estado)}</td>
            <td>
                <button class="btn-editar"
                    data-id="${escaparHTML(usuario.id)}">
                    EDITAR
                </button>

                <button class="btn-eliminar"
                    data-id="${escaparHTML(usuario.id)}">
                    ELIMINAR
                </button>
            </td>
        `;

        listaUsuarios.appendChild(fila);
    });

    actualizarResumen();
}

// 6. Actualizar contadores

function actualizarResumen() {

    totalUsuarios.textContent = usuarios.length;

    usuariosActivos.textContent =
        usuarios.filter(usuario => usuario.estado === "Activo").length;

    usuariosInactivos.textContent =
        usuarios.filter(usuario => usuario.estado === "Inactivo").length;
}

// 7. Limpiar formulario

function limpiarFormulario() {

    formulario.reset();

    document.getElementById("usuarioId").value = "";

    btnGuardar.textContent = "REGISTRAR USUARIO";
}

// 8. CREAR Y ACTUALIZAR USUARIOS

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("usuarioId").value;

    const nombre = document.getElementById("nombre").value.trim();
    const empleado = document.getElementById("numeroEmpleado").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const rol = document.getElementById("rol").value;
    const estado = document.getElementById("estado").value;

    if (!nombre || !empleado || !correo || !rol || !estado) {
        alert("Completa todos los campos.");
        return;
    }

    // Comprobar que no se repita el número de empleado

    const empleadoRepetido = usuarios.some(usuario =>
        usuario.empleado.toLowerCase() === empleado.toLowerCase() &&
        usuario.id !== id
    );

    if (empleadoRepetido) {
        alert("Este número de empleado ya está registrado.");
        return;
    }

    // Comprobar que no se repita el correo

    const correoRepetido = usuarios.some(usuario =>
        usuario.correo.toLowerCase() === correo.toLowerCase() &&
        usuario.id !== id
    );

    if (correoRepetido) {
        alert("Este correo ya está registrado.");
        return;
    }

    const nuevoUsuario = {
        id: id || Date.now().toString(),
        nombre,
        empleado,
        correo,
        rol,
        estado
    };

    if (id) {

        // ACTUALIZAR

        usuarios = usuarios.map(usuario =>
            usuario.id === id ? nuevoUsuario : usuario
        );

        alert("Usuario actualizado correctamente.");

    } else {

        // CREAR

        usuarios.push(nuevoUsuario);

        alert("Usuario registrado correctamente.");
    }

    guardarDatos();
    mostrarUsuarios();
    limpiarFormulario();

});

// 9. EDITAR Y ELIMINAR USUARIOS

listaUsuarios.addEventListener("click", function(event) {

    const id = event.target.dataset.id;

    if (!id) return;

    // EDITAR

    if (event.target.classList.contains("btn-editar")) {

        const usuario = usuarios.find(usuario => usuario.id === id);

        if (!usuario) return;

        document.getElementById("usuarioId").value = usuario.id;
        document.getElementById("nombre").value = usuario.nombre;
        document.getElementById("numeroEmpleado").value = usuario.empleado;
        document.getElementById("correo").value = usuario.correo;
        document.getElementById("rol").value = usuario.rol;
        document.getElementById("estado").value = usuario.estado;

        btnGuardar.textContent = "ACTUALIZAR USUARIO";

        formulario.scrollIntoView({
            behavior: "smooth"
        });
    }

    // ELIMINAR

    if (event.target.classList.contains("btn-eliminar")) {

        const confirmar = confirm(
            "¿Estás seguro de eliminar este usuario?"
        );

        if (!confirmar) return;

        usuarios = usuarios.filter(usuario => usuario.id !== id);

        guardarDatos();
        mostrarUsuarios();
        limpiarFormulario();

        alert("Usuario eliminado correctamente.");
    }

});

// 10. BUSCAR USUARIOS

buscarUsuario.addEventListener("input", function() {

    mostrarUsuarios(this.value);

});

// 11. CANCELAR EDICIÓN

btnCancelar.addEventListener("click", function() {

    limpiarFormulario();

});

// 12. INICIAR SISTEMA

mostrarUsuarios();

console.log("SIAP - Panel CRUD iniciado correctamente.");