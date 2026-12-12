
import { useState } from "react";
import { useAuth } from "../context/useAuth";
import SelectorPersonalizado from "../components/SelectorPersonalizado";

const CLAVE_CLIENTES = "motoG3_clientes";

const datosIniciales = {
    nombres: "",
    apellidos: "",
    tipoDocumento: "DNI",
    numeroDocumento: "",
    correo: "",
    telefono: "",
    password: "",
    confirmarPassword: ""
};

const tiposDocumento = [
    "DNI",
    "Carné de extranjería",
    "Pasaporte"
];

// Convertir la contraseña en un resumen SHA-256.
async function generarHash(password) {
    const datos = new TextEncoder().encode(password);
    const resultado = await crypto.subtle.digest("SHA-256", datos);

    return Array.from(new Uint8Array(resultado))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Recuperar clientes guardados.
function obtenerClientes() {
    try {
        const clientes = JSON.parse(
            localStorage.getItem(CLAVE_CLIENTES) || "[]"
        );

        return Array.isArray(clientes) ? clientes : [];
    } catch {
        return [];
    }
}

// Reglas de validación.
const reglas = {
    nombres: /^[\p{L}\s]+$/u,
    apellidos: /^[\p{L}\s]+$/u,
    dni: /^[0-9]{8}$/,
    carnet: /^[0-9]{9}$/,
    pasaporte: /^[A-Za-z0-9]{6,12}$/,
    telefono: /^9[0-9]{8}$/,
    correo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
};

function Cuenta() {
    const {
        usuario,
        cargando,
        iniciarSesionGlobal,
        cerrarSesionGlobal
    } = useAuth();

    const [modo, setModo] = useState("login");
    const [datos, setDatos] = useState(datosIniciales);
    const [mensaje, setMensaje] = useState("");
    const [tipoMensaje, setTipoMensaje] = useState("error");

    // Actualizar campos.
    const manejarCambio = (e) => {
        const { name, value } = e.target;
        let valor = value;

        if (name === "nombres" || name === "apellidos") {
            valor = value.replace(/[^\p{L}\s]/gu, "");
        }

        if (name === "numeroDocumento") {
            if (
                datos.tipoDocumento === "DNI" ||
                datos.tipoDocumento === "Carné de extranjería"
            ) {
                valor = value.replace(/\D/g, "");
            } else {
                valor = value
                    .replace(/[^a-zA-Z0-9]/g, "")
                    .toUpperCase();
            }
        }

        if (name === "telefono") {
            valor = value.replace(/\D/g, "").slice(0, 9);
        }

        if (name === "correo") {
            valor = value.trimStart();
        }

        setDatos(anterior => ({
            ...anterior,
            [name]: valor
        }));

        setMensaje("");
    };

    // Cambiar tipo de documento.
    const manejarTipoDocumento = (e) => {
        setDatos(anterior => ({
            ...anterior,
            tipoDocumento: e.target.value,
            numeroDocumento: ""
        }));

        setMensaje("");
    };

    const cambiarModo = (nuevoModo) => {
        setModo(nuevoModo);
        setMensaje("");
        setTipoMensaje("error");
        setDatos(datosIniciales);
    };

    // Validar datos del registro.
    const validarRegistro = () => {
        if (!reglas.nombres.test(datos.nombres.trim())) {
            return "Los nombres solo deben contener letras y espacios.";
        }

        if (!reglas.apellidos.test(datos.apellidos.trim())) {
            return "Los apellidos solo deben contener letras y espacios.";
        }

        if (!tiposDocumento.includes(datos.tipoDocumento)) {
            return "Selecciona un tipo de documento válido.";
        }

        const numero = datos.numeroDocumento.trim();

        if (
            datos.tipoDocumento === "DNI" &&
            !reglas.dni.test(numero)
        ) {
            return "El DNI debe contener exactamente 8 números.";
        }

        if (
            datos.tipoDocumento === "Carné de extranjería" &&
            !reglas.carnet.test(numero)
        ) {
            return "El carné de extranjería debe contener 9 números.";
        }

        if (
            datos.tipoDocumento === "Pasaporte" &&
            !reglas.pasaporte.test(numero)
        ) {
            return "El pasaporte debe contener entre 6 y 12 caracteres alfanuméricos.";
        }

        if (!reglas.correo.test(datos.correo.trim())) {
            return "Ingresa un correo electrónico válido.";
        }

        if (!reglas.telefono.test(datos.telefono)) {
            return "El teléfono debe comenzar con 9 y contener 9 números.";
        }

        if (datos.password.length < 8) {
            return "La contraseña debe tener como mínimo 8 caracteres.";
        }

        if (datos.password !== datos.confirmarPassword) {
            return "Las contraseñas no coinciden.";
        }

        return "";
    };

    // Registrar un cliente.
    const registrarCliente = async (e) => {
        e.preventDefault();

        const errorValidacion = validarRegistro();

        if (errorValidacion) {
            setTipoMensaje("error");
            setMensaje(errorValidacion);
            return;
        }

        const clientes = obtenerClientes();
        const correo = datos.correo.trim().toLowerCase();
        const numeroDocumento = datos.numeroDocumento.trim();

        const correoExiste = clientes.some(
            cliente => cliente.correo === correo
        );

        if (correoExiste) {
            setTipoMensaje("error");
            setMensaje("Este correo ya está registrado.");
            return;
        }

        const documentoExiste = clientes.some(
            cliente =>
                cliente.tipoDocumento === datos.tipoDocumento &&
                cliente.numeroDocumento === numeroDocumento
        );

        if (documentoExiste) {
            setTipoMensaje("error");
            setMensaje("Este documento ya está registrado.");
            return;
        }

        try {
            const passwordHash = await generarHash(datos.password);

            const nuevoCliente = {
                nombres: datos.nombres.trim(),
                apellidos: datos.apellidos.trim(),
                tipoDocumento: datos.tipoDocumento,
                numeroDocumento,
                correo,
                telefono: datos.telefono,
                passwordHash,
                fechaRegistro: new Date().toISOString()
            };

            clientes.push(nuevoCliente);

            localStorage.setItem(
                CLAVE_CLIENTES,
                JSON.stringify(clientes)
            );

            setDatos(datosIniciales);
            setModo("login");
            setTipoMensaje("exito");
            setMensaje(
                "¡Registro realizado correctamente! Ya puedes iniciar sesión."
            );

        } catch (error) {
            console.error("Error al registrar:", error);

            setTipoMensaje("error");
            setMensaje(
                "No se pudo completar el registro."
            );
        }
    };

    // Iniciar sesión.
    const iniciarSesion = async (e) => {
        e.preventDefault();

        try {
            const correo = datos.correo.trim().toLowerCase();

            if (!reglas.correo.test(correo)) {
                setTipoMensaje("error");
                setMensaje("Ingresa un correo válido.");
                return;
            }

            const passwordHash = await generarHash(datos.password);

            const cliente = obtenerClientes().find(
                persona =>
                    persona.correo === correo &&
                    persona.passwordHash === passwordHash
            );

            if (!cliente) {
                setTipoMensaje("error");
                setMensaje("Correo o contraseña incorrectos.");
                return;
            }

            iniciarSesionGlobal(cliente);
            setDatos(datosIniciales);
            setMensaje("");

        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            setTipoMensaje("error");
            setMensaje("No se pudo iniciar sesión.");
        }
    };

    // Cerrar sesión.
    const cerrarSesion = () => {
        cerrarSesionGlobal();

        setModo("login");
        setDatos(datosIniciales);
        setMensaje("Has cerrado sesión correctamente.");
        setTipoMensaje("exito");
    };

    if (cargando) {
        return (
            <section className="seccion pagina-cuenta">
                <p>Comprobando sesión...</p>
            </section>
        );
    }

    // Perfil del cliente.
    if (usuario) {
        return (
            <section className="seccion pagina-cuenta">
                <div className="cuenta-portada">
                    <span className="etiqueta">
                        TU ESPACIO MOTO G3
                    </span>

                    <h1>Mi cuenta</h1>
                    <p>Bienvenido a tu cuenta de cliente.</p>
                </div>

                <div className="cuenta-contenedor">
                    <div className="perfil-cliente">
                        <h2>¡Hola, {usuario.nombres}!</h2>

                        <p className="cuenta-descripcion">
                            Estos son los datos de tu cuenta.
                        </p>

                        <div className="dato-perfil">
                            <strong>Nombres:</strong>
                            <span>{usuario.nombres}</span>
                        </div>

                        <div className="dato-perfil">
                            <strong>Apellidos:</strong>
                            <span>{usuario.apellidos}</span>
                        </div>

                        <div className="dato-perfil">
                            <strong>Tipo de documento:</strong>
                            <span>{usuario.tipoDocumento}</span>
                        </div>

                        <div className="dato-perfil">
                            <strong>Número de documento:</strong>
                            <span>{usuario.numeroDocumento}</span>
                        </div>

                        <div className="dato-perfil">
                            <strong>Correo electrónico:</strong>
                            <span>{usuario.correo}</span>
                        </div>

                        <div className="dato-perfil">
                            <strong>Teléfono:</strong>
                            <span>{usuario.telefono}</span>
                        </div>

                        <button
                            type="button"
                            className="boton"
                            onClick={cerrarSesion}
                        >
                            Cerrar sesión
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="seccion pagina-cuenta">
            <div className="cuenta-portada">
                <span className="etiqueta">
                    TU ESPACIO MOTO G3
                </span>

                <h1>Mi cuenta</h1>

                <p>
                    Accede a tu cuenta o regístrate para disfrutar
                    de tu experiencia en MOTO G3.
                </p>
            </div>

            <div className="cuenta-contenedor">
                <div className="cuenta-selector">
                    <button
                        type="button"
                        className={
                            modo === "login"
                                ? "cuenta-tab activo"
                                : "cuenta-tab"
                        }
                        onClick={() => cambiarModo("login")}
                    >
                        Iniciar sesión
                    </button>

                    <button
                        type="button"
                        className={
                            modo === "registro"
                                ? "cuenta-tab activo"
                                : "cuenta-tab"
                        }
                        onClick={() => cambiarModo("registro")}
                    >
                        Registrarse
                    </button>
                </div>

                <div className="cuenta-formulario">
                    {modo === "login" ? (
                        <>
                            <h2>Bienvenido nuevamente</h2>

                            <p className="cuenta-descripcion">
                                Ingresa tus datos para acceder a tu cuenta.
                            </p>

                            <form onSubmit={iniciarSesion}>
                                <div className="campo-cuenta">
                                    <label htmlFor="correo-login">
                                        Correo electrónico
                                    </label>

                                    <input
                                        type="email"
                                        id="correo-login"
                                        name="correo"
                                        value={datos.correo}
                                        onChange={manejarCambio}
                                        placeholder="ejemplo@correo.com"
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="password-login">
                                        Contraseña
                                    </label>

                                    <input
                                        type="password"
                                        id="password-login"
                                        name="password"
                                        value={datos.password}
                                        onChange={manejarCambio}
                                        placeholder="Ingresa tu contraseña"
                                        autoComplete="current-password"
                                        required
                                    />
                                </div>

                                <button type="submit" className="boton">
                                    Iniciar sesión
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <h2>Crear una cuenta</h2>

                            <p className="cuenta-descripcion">
                                Completa tus datos para registrarte en MOTO G3.
                            </p>

                            <form onSubmit={registrarCliente}>
                                <div className="grupo-campos">
                                    <div className="campo-cuenta">
                                        <label htmlFor="nombres">
                                            Nombres
                                        </label>

                                        <input
                                            type="text"
                                            id="nombres"
                                            name="nombres"
                                            value={datos.nombres}
                                            onChange={manejarCambio}
                                            placeholder="Tus nombres"
                                            autoComplete="given-name"
                                            required
                                        />
                                    </div>

                                    <div className="campo-cuenta">
                                        <label htmlFor="apellidos">
                                            Apellidos
                                        </label>

                                        <input
                                            type="text"
                                            id="apellidos"
                                            name="apellidos"
                                            value={datos.apellidos}
                                            onChange={manejarCambio}
                                            placeholder="Tus apellidos"
                                            autoComplete="family-name"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="tipoDocumento">
                                        Tipo de documento
                                    </label>

                                    <SelectorPersonalizado
                                        id="tipoDocumento"
                                        name="tipoDocumento"
                                        value={datos.tipoDocumento}
                                        onChange={manejarTipoDocumento}
                                        required
                                        options={tiposDocumento.map(tipo => ({
                                            value: tipo,
                                            label: tipo
                                        }))}
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="numeroDocumento">
                                        Número de documento
                                    </label>

                                    <input
                                        type="text"
                                        id="numeroDocumento"
                                        name="numeroDocumento"
                                        value={datos.numeroDocumento}
                                        onChange={manejarCambio}
                                        placeholder={
                                            datos.tipoDocumento === "DNI"
                                                ? "8 números"
                                                : datos.tipoDocumento === "Carné de extranjería"
                                                    ? "9 números"
                                                    : "6 a 12 caracteres"
                                        }
                                        maxLength={
                                            datos.tipoDocumento === "DNI"
                                                ? 8
                                                : datos.tipoDocumento === "Carné de extranjería"
                                                    ? 9
                                                    : 12
                                        }
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="correo-registro">
                                        Correo electrónico
                                    </label>

                                    <input
                                        type="email"
                                        id="correo-registro"
                                        name="correo"
                                        value={datos.correo}
                                        onChange={manejarCambio}
                                        placeholder="ejemplo@correo.com"
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="telefono">
                                        Teléfono
                                    </label>

                                    <input
                                        type="tel"
                                        id="telefono"
                                        name="telefono"
                                        value={datos.telefono}
                                        onChange={manejarCambio}
                                        placeholder="9 dígitos"
                                        maxLength={9}
                                        autoComplete="tel"
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="password-registro">
                                        Contraseña
                                    </label>

                                    <input
                                        type="password"
                                        id="password-registro"
                                        name="password"
                                        value={datos.password}
                                        onChange={manejarCambio}
                                        placeholder="Crea una contraseña"
                                        minLength={8}
                                        autoComplete="new-password"
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="confirmar-password">
                                        Confirmar contraseña
                                    </label>

                                    <input
                                        type="password"
                                        id="confirmar-password"
                                        name="confirmarPassword"
                                        value={datos.confirmarPassword}
                                        onChange={manejarCambio}
                                        placeholder="Repite tu contraseña"
                                        minLength={8}
                                        autoComplete="new-password"
                                        required
                                    />
                                </div>

                                <button type="submit" className="boton">
                                    Crear cuenta
                                </button>
                            </form>
                        </>
                    )}

                    {mensaje && (
                        <p
                            className={
                                tipoMensaje === "exito"
                                    ? "mensaje-cuenta mensaje-exito"
                                    : "mensaje-cuenta"
                            }
                            role="status"
                        >
                            {mensaje}
                        </p>
                    )}
                </div>

                <div className="cuenta-visitante">
                    <p>¿Prefieres continuar sin registrarte?</p>
                    <span>
                        Puedes realizar tu compra como visitante.
                    </span>
                </div>
            </div>
        </section>
    );
}

export default Cuenta;
