
const formulario = document.getElementById("formularioUsuario");
const listaUsuarios = document.getElementById("listaUsuarios");

const totalUsuarios = document.getElementById("totalUsuarios");
const usuariosActivos = document.getElementById("usuariosActivos");
const usuariosInactivos = document.getElementById("usuariosInactivos");

const buscarUsuario = document.getElementById("buscarUsuario");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");


let usuarios = JSON.parse(localStorage.getItem("usuariosSIAP")) || [];


function guardarDatos() {
    localStorage.setItem("usuariosSIAP", JSON.stringify(usuarios));
}


function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);
}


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
    ${usuario.estado === "Pendiente" ? `
        <button class="btn-autorizar" data-id="${escaparHTML(usuario.id)}">
            AUTORIZAR
        </button>

        <button class="btn-negar" data-id="${escaparHTML(usuario.id)}">
            NEGAR
        </button>
    ` : ""}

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


function actualizarResumen() {

    totalUsuarios.textContent = usuarios.length;

    usuariosActivos.textContent =
        usuarios.filter(usuario => usuario.estado === "Activo").length;

    usuariosInactivos.textContent =
        usuarios.filter(usuario => usuario.estado === "Inactivo").length;
}


function limpiarFormulario() {

    formulario.reset();

    document.getElementById("usuarioId").value = "";

    btnGuardar.textContent = "REGISTRAR USUARIO";
}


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


    const empleadoRepetido = usuarios.some(usuario =>
        usuario.empleado.toLowerCase() === empleado.toLowerCase() &&
        usuario.id !== id
    );

    if (empleadoRepetido) {
        alert("Este número de empleado ya está registrado.");
        return;
    }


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


        usuarios = usuarios.map(usuario =>
            usuario.id === id ? nuevoUsuario : usuario
        );

        alert("Usuario actualizado correctamente.");

    } else {


        usuarios.push(nuevoUsuario);

        alert("Usuario registrado correctamente.");
    }

    guardarDatos();
    mostrarUsuarios();
    limpiarFormulario();

});



listaUsuarios.addEventListener("click", function(event) {

    const boton = event.target.closest("button[data-id]");

    if (!boton) return;

    const id = boton.dataset.id;
    const usuario = usuarios.find(usuario => usuario.id === id);

    if (!usuario) return;

    const rolSesion = sessionStorage.getItem("siapRol");

    // AUTORIZAR SOLICITUD
    if (boton.classList.contains("btn-autorizar")) {

        if (rolSesion !== "Supervisor" &&
            rolSesion !== "Administrador") {
            alert("No tienes permiso para autorizar usuarios.");
            return;
        }

        if (usuario.estado !== "Pendiente") return;

        usuario.estado = "Activo";

        guardarDatos();
        mostrarUsuarios();

        alert("Usuario autorizado correctamente.");
        return;
    }

    if (boton.classList.contains("btn-negar")) {

        if (rolSesion !== "Supervisor" &&
            rolSesion !== "Administrador") {
            alert("No tienes permiso para negar solicitudes.");
            return;
        }

        if (usuario.estado !== "Pendiente") return;

        usuario.estado = "Rechazado";

        guardarDatos();
        mostrarUsuarios();

        alert("Solicitud rechazada. El registro se conserva.");
        return;
    }

    if (boton.classList.contains("btn-editar")) {

        document.getElementById("usuarioId").value = usuario.id;
        document.getElementById("nombre").value = usuario.nombre;
        document.getElementById("numeroEmpleado").value = usuario.empleado;
        document.getElementById("correo").value = usuario.correo;
        document.getElementById("rol").value = usuario.rol;
        document.getElementById("estado").value = usuario.estado;

        btnGuardar.textContent = "ACTUALIZAR USUARIO";

        formulario.scrollIntoView({ behavior: "smooth" });
        return;
    }

    if (boton.classList.contains("btn-eliminar")) {

        if (rolSesion !== "Administrador") {
            alert("Solo un administrador puede eliminar usuarios.");
            return;
        }

        if (!confirm("¿Deseas eliminar definitivamente este usuario?")) {
            return;
        }

        usuarios = usuarios.filter(usuario => usuario.id !== id);

        guardarDatos();
        mostrarUsuarios();
        limpiarFormulario();

        alert("Usuario eliminado correctamente.");
    }

});


buscarUsuario.addEventListener("input", function() {

    mostrarUsuarios(this.value);

});


btnCancelar.addEventListener("click", function() {

    limpiarFormulario();

});


mostrarUsuarios();

console.log("SIAP - Panel CRUD iniciado correctamente.");

const selectorAdministrador = document.getElementById("usuarioAdministrador");
const btnAgregarAdministrador = document.getElementById("btnAgregarAdministrador");
const listaAdministradores = document.getElementById("listaAdministradores");

function actualizarAdministradores() {

    const esAdmin = sessionStorage.getItem("siapRol") === "Administrador";

    if (!selectorAdministrador || !listaAdministradores) return;

    selectorAdministrador.innerHTML =
        '<option value="">Seleccionar usuario</option>';

    listaAdministradores.innerHTML = "";

    const administradores = usuarios.filter(usuario =>
        usuario.rol === "Administrador" && usuario.estado === "Activo"
    );

    const disponibles = usuarios.filter(usuario =>
        usuario.estado === "Activo" &&
        usuario.rol !== "Administrador"
    );

    disponibles.forEach(usuario => {
        const opcion = document.createElement("option");
        opcion.value = usuario.id;
        opcion.textContent = usuario.nombre;
        selectorAdministrador.appendChild(opcion);
    });

    if (administradores.length === 0) {
        listaAdministradores.innerHTML =
            '<tr><td colspan="4">No hay administradores registrados.</td></tr>';
    }

    administradores.forEach(usuario => {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${escaparHTML(usuario.nombre)}</td>
            <td>${escaparHTML(usuario.empleado)}</td>
            <td>${escaparHTML(usuario.correo)}</td>
            <td>
                ${esAdmin && administradores.length > 1 ? `
                    <button class="btn-quitar-admin"
                        data-id="${escaparHTML(usuario.id)}">
                        QUITAR ADMINISTRADOR
                    </button>
                ` : "ADMINISTRADOR"}
            </td>
        `;

        listaAdministradores.appendChild(fila);
    });

    selectorAdministrador.disabled = !esAdmin;
    btnAgregarAdministrador.disabled = !esAdmin;
}

if (btnAgregarAdministrador) {

    btnAgregarAdministrador.addEventListener("click", function() {

        if (sessionStorage.getItem("siapRol") !== "Administrador") {
            alert("Solo un administrador puede realizar esta acción.");
            return;
        }

        const id = selectorAdministrador.value;

        if (!id) {
            alert("Selecciona un usuario.");
            return;
        }

        const usuario = usuarios.find(usuario => usuario.id === id);

        if (!usuario || usuario.estado !== "Activo") return;

        usuario.rol = "Administrador";

        guardarDatos();
        mostrarUsuarios();
        actualizarAdministradores();

        alert("Administrador agregado correctamente.");
    });
}

if (listaAdministradores) {

    listaAdministradores.addEventListener("click", function(event) {

        const boton = event.target.closest(".btn-quitar-admin");

        if (!boton) return;

        if (sessionStorage.getItem("siapRol") !== "Administrador") {
            alert("Solo un administrador puede realizar esta acción.");
            return;
        }

        const usuario = usuarios.find(usuario =>
            usuario.id === boton.dataset.id
        );

        if (!usuario || usuario.rol !== "Administrador") return;

        const totalAdmins = usuarios.filter(usuario =>
            usuario.rol === "Administrador" && usuario.estado === "Activo"
        ).length;

        if (totalAdmins <= 1) {
            alert("No puedes retirar al último administrador.");
            return;
        }

        if (!confirm("¿Retirar los privilegios de administrador de este usuario?")) {
            return;
        }

        usuario.rol = "Oficial";

        guardarDatos();
        mostrarUsuarios();
        actualizarAdministradores();

        alert("Se retiraron los privilegios administrativos.");
    });
}

actualizarAdministradores();