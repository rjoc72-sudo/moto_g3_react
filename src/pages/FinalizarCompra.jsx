import { useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/useAuth";
import { useCarrito } from "../context/useCarrito";
import ComprobantePedido from "../components/ComprobantePedido";
import SelectorPersonalizado from "../components/SelectorPersonalizado";

import departamentosData from "../data/ubicaciones/1_ubigeo_departamentos.json";
import provinciasData from "../data/ubicaciones/2_ubigeo_provincias.json";
import distritosData from "../data/ubicaciones/3_ubigeo_distritos.json";

const CLAVE_PEDIDOS = "motoG3_pedidos";

const departamentos = departamentosData.ubigeo_departamentos;
const provincias = provinciasData.ubigeo_provincias;
const distritos = distritosData.ubigeo_distritos;

const tiposDocumento = [
    "DNI",
    "Carné de extranjería",
    "Pasaporte"
];

const datosVacios = {
    nombres: "",
    apellidos: "",
    tipoDocumento: "DNI",
    numeroDocumento: "",
    correo: "",
    telefono: "",
    departamento: "",
    provincia: "",
    distrito: "",
    direccion: "",
    referencia: ""
};

const metodosPago = [
    { id: "yape", nombre: "Yape" },
    { id: "plin", nombre: "Plin" },
    { id: "transferencia", nombre: "Transferencia bancaria" },
    { id: "tarjeta", nombre: "Tarjeta de débito o crédito" }
];

const reglas = {
    nombres: /^[\p{L}\s]+$/u,
    apellidos: /^[\p{L}\s]+$/u,
    dni: /^[0-9]{8}$/,
    carnet: /^[0-9]{9}$/,
    pasaporte: /^[A-Za-z0-9]{6,12}$/,
    telefono: /^9[0-9]{8}$/,
    correo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
};

function formatoSoles(valor) {
    return valor.toLocaleString("es-PE", {
        style: "currency",
        currency: "PEN",
        minimumFractionDigits: 2
    });
}

function generarNumeroPedido() {
    return `MG3-${Date.now()}`;
}

function FinalizarCompra() {
    const { usuario, cargando } = useAuth();

    const {
        productosCarrito,
        cantidadTotal,
        totalCarrito,
        vaciarCarrito
    } = useCarrito();

    const [modo, setModo] = useState(usuario ? "registrado" : "visitante");
    const [datos, setDatos] = useState(datosVacios);
    const [metodoPago, setMetodoPago] = useState("yape");
    const [confirmacion, setConfirmacion] = useState(null);
    const [mensaje, setMensaje] = useState("");

    // Filtrar provincias según el departamento.
    const departamentoSeleccionado = departamentos.find(
        departamento => departamento.departamento === datos.departamento
    );

    const provinciasDisponibles = provincias.filter(
        provincia =>
            provincia.departamento_id === departamentoSeleccionado?.id
    );

    // Filtrar distritos según la provincia.
    const provinciaSeleccionada = provinciasDisponibles.find(
        provincia => provincia.provincia === datos.provincia
    );

    const distritosDisponibles = distritos.filter(
        distrito =>
            distrito.provincia_id === provinciaSeleccionada?.id
    );

    // Datos del cliente registrado.
    const datosCliente = usuario
        ? {
            nombres: usuario.nombres,
            apellidos: usuario.apellidos,
            tipoDocumento: usuario.tipoDocumento,
            numeroDocumento: usuario.numeroDocumento,
            correo: usuario.correo,
            telefono: usuario.telefono
        }
        : datosVacios;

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

    // Cambiar departamento.
    const manejarCambioDepartamento = (e) => {
        setDatos(anterior => ({
            ...anterior,
            departamento: e.target.value,
            provincia: "",
            distrito: ""
        }));

        setMensaje("");
    };

    // Cambiar provincia.
    const manejarCambioProvincia = (e) => {
        setDatos(anterior => ({
            ...anterior,
            provincia: e.target.value,
            distrito: ""
        }));

        setMensaje("");
    };

    // Descuento del 2%.
    const descuento = modo === "registrado"
        ? Number((totalCarrito * 0.02).toFixed(2))
        : 0;

    const totalFinal = Number(
        (totalCarrito - descuento).toFixed(2)
    );

    const nombreMetodoPago = metodosPago.find(
        metodo => metodo.id === metodoPago
    )?.nombre || "No seleccionado";

    // Validar datos del comprador.
    const validarComprador = (comprador) => {
        if (
            !comprador.nombres ||
            !reglas.nombres.test(comprador.nombres.trim())
        ) {
            return "Los nombres solo deben contener letras y espacios.";
        }

        if (
            !comprador.apellidos ||
            !reglas.apellidos.test(comprador.apellidos.trim())
        ) {
            return "Los apellidos solo deben contener letras y espacios.";
        }

        if (!tiposDocumento.includes(comprador.tipoDocumento)) {
            return "Selecciona un tipo de documento válido.";
        }

        const numero = comprador.numeroDocumento?.trim() || "";

        if (
            comprador.tipoDocumento === "DNI" &&
            !reglas.dni.test(numero)
        ) {
            return "El DNI debe contener exactamente 8 números.";
        }

        if (
            comprador.tipoDocumento === "Carné de extranjería" &&
            !reglas.carnet.test(numero)
        ) {
            return "El carné de extranjería debe contener 9 números.";
        }

        if (
            comprador.tipoDocumento === "Pasaporte" &&
            !reglas.pasaporte.test(numero)
        ) {
            return "El pasaporte debe contener entre 6 y 12 caracteres alfanuméricos.";
        }

        if (!reglas.correo.test(comprador.correo.trim())) {
            return "Ingresa un correo electrónico válido.";
        }

        if (!reglas.telefono.test(comprador.telefono)) {
            return "El teléfono debe comenzar con 9 y contener 9 números.";
        }

        return "";
    };

    // Confirmar pedido simulado.
    const confirmarCompra = (e) => {
        e.preventDefault();
        setMensaje("");

        const datosComprador = modo === "registrado"
            ? datosCliente
            : datos;

        if (productosCarrito.length === 0) {
            setMensaje("No hay productos en el carrito.");
            return;
        }

        const errorComprador = validarComprador(datosComprador);

        if (errorComprador) {
            setMensaje(errorComprador);
            return;
        }

        // Validar dirección de entrega.
        if (
            !datos.departamento.trim() ||
            !datos.provincia.trim() ||
            !datos.distrito.trim() ||
            !datos.direccion.trim()
        ) {
            setMensaje(
                "Completa todos los datos obligatorios de entrega."
            );
            return;
        }

        // Comprobar que las ubicaciones correspondan entre sí.
        const departamentoValido = departamentos.some(
            departamento =>
                departamento.departamento === datos.departamento
        );

        const provinciaValida = provinciasDisponibles.some(
            provincia =>
                provincia.provincia === datos.provincia
        );

        const distritoValido = distritosDisponibles.some(
            distrito =>
                distrito.distrito === datos.distrito
        );

        if (
            !departamentoValido ||
            !provinciaValida ||
            !distritoValido
        ) {
            setMensaje("Comprueba los datos de ubicación de entrega.");
            return;
        }

        if (!metodosPago.some(metodo => metodo.id === metodoPago)) {
            setMensaje("Selecciona un método de pago.");
            return;
        }

        // Crear pedido.
        const pedido = { 
            numero: generarNumeroPedido(),
            fecha: new Date().toISOString(),
            modalidad: modo,

            cliente: {
                nombres: datosComprador.nombres.trim(),
                apellidos: datosComprador.apellidos.trim(),
                tipoDocumento: datosComprador.tipoDocumento,
                numeroDocumento: datosComprador.numeroDocumento.trim(),
                correo: datosComprador.correo.trim().toLowerCase(),
                telefono: datosComprador.telefono.trim()
            },

            direccionEntrega: {
                departamento: datos.departamento.trim(),
                provincia: datos.provincia.trim(),
                distrito: datos.distrito.trim(),
                direccion: datos.direccion.trim(),
                referencia: datos.referencia.trim()
            },

            metodoPago: {
                codigo: metodoPago,
                nombre: nombreMetodoPago,
                estado: "Pendiente de pago",
                modalidad: "Simulado"
            },

            productos: productosCarrito.map(producto => ({
                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: producto.cantidad,
                subtotal: producto.subtotal
            })),

            cantidadTotal,
            subtotal: totalCarrito,
            descuento,
            total: totalFinal,

            estado: "Pedido simulado - pendiente de pago"
        };

        try {
            const pedidosGuardados = JSON.parse(
                localStorage.getItem(CLAVE_PEDIDOS) || "[]"
            );

            if (!Array.isArray(pedidosGuardados)) {
                throw new Error("Formato de pedidos no válido.");
            }

            pedidosGuardados.push(pedido);

            localStorage.setItem(
                CLAVE_PEDIDOS,
                JSON.stringify(pedidosGuardados)
            );

            setConfirmacion(pedido);
            vaciarCarrito();

        } catch (error) {
            console.error("Error al guardar el pedido:", error);

            setMensaje(
                "No se pudo guardar el pedido. Comprueba el almacenamiento del navegador."
            );
        }
    };

    if (cargando) {
        return (
            <section className="seccion pagina-finalizar">
                <p>Comprobando información del cliente...</p>
            </section>
        );
    }

    // Confirmación y comprobante.
    if (confirmacion) {
        return (
            <section className="seccion pagina-finalizar">
                <div className="compra-confirmada">
                    <span className="etiqueta">MOTO G3</span>

                    <h1>¡Pedido registrado!</h1>

                    <p>
                        Tu compra simulada se ha registrado correctamente.
                    </p>

                    <div className="confirmacion-numero">
                        <strong>Número de pedido:</strong>
                        <span>{confirmacion.numero}</span>
                    </div>

                    <p className="compra-aviso">
                        Tu pedido está registrado como pendiente de pago.
                        No se ha realizado ningún cobro.
                    </p>
                </div>

                <ComprobantePedido pedido={confirmacion} />

                <div className="comprobante-acciones no-imprimir">
                    <Link to="/" className="boton">
                        Volver al inicio
                    </Link>
                </div>
            </section>
        );
    }

    // Carrito vacío.
    if (productosCarrito.length === 0) {
        return (
            <section className="seccion pagina-finalizar">
                <div className="carrito-vacio">
                    <h1>No hay productos para comprar</h1>

                    <p>
                        Agrega alguna motocicleta antes de continuar.
                    </p>

                    <Link to="/catalogo" className="boton">
                        Ir al catálogo
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="seccion pagina-finalizar">
            <div className="finalizar-portada">
                <span className="etiqueta">MOTO G3</span>

                <h1>Finalizar compra</h1>

                <p>
                    Completa tus datos y revisa tu pedido.
                </p>
            </div>

            {/* MODALIDAD DE COMPRA */}
            <div className="modalidad-compra">
                <h2>¿Cómo deseas comprar?</h2>

                <div className="modalidad-opciones">
                    {usuario && (
                        <button
                            type="button"
                            className={
                                modo === "registrado"
                                    ? "modalidad-opcion activa"
                                    : "modalidad-opcion"
                            }
                            onClick={() => {
                                setModo("registrado");
                                setMensaje("");
                            }}
                        >
                            Cliente registrado
                            <span>Descuento del 2%</span>
                        </button>
                    )}

                    <button
                        type="button"
                        className={
                            modo === "visitante"
                                ? "modalidad-opcion activa"
                                : "modalidad-opcion"
                        }
                        onClick={() => {
                            setModo("visitante");
                            setMensaje("");
                        }}
                    >
                        Comprar como visitante
                        <span>Sin registro ni descuento</span>
                    </button>
                </div>

                {/* PROMOCIÓN PARA VISITANTES */}
                {!usuario && (
                    <div className="registro-promocion">
                        <div className="registro-promocion-contenido">
                            <span className="registro-promocion-etiqueta">
                                BENEFICIO MOTO G3
                            </span>

                            <h3>
                                ¡Regístrate y obtén un 2% de descuento!
                            </h3>

                            <p>
                                Crea tu cuenta MOTO G3 y disfruta de un
                                descuento en tu compra como cliente registrado.
                            </p>
                        </div>

                        <Link
                            to="/cuenta"
                            className="boton registro-promocion-boton"
                        >
                            Crear mi cuenta
                        </Link>

                        <p className="registro-promocion-login">
                            ¿Ya tienes una cuenta?{" "}
                            <Link to="/cuenta">
                                Inicia sesión
                            </Link>
                        </p>
                    </div>
                )}
            </div>

            <form onSubmit={confirmarCompra}>
                <div className="finalizar-contenedor">

                    {/* DATOS DEL COMPRADOR */}
                    <div className="finalizar-formulario">
                        <h2>Datos del comprador</h2>

                        {modo === "registrado" ? (
                            <div className="datos-registrados">
                                <p>
                                    Utilizaremos los datos de tu cuenta.
                                </p>

                                <div className="dato-perfil">
                                    <strong>Nombres:</strong>
                                    <span>{datosCliente.nombres}</span>
                                </div>

                                <div className="dato-perfil">
                                    <strong>Apellidos:</strong>
                                    <span>{datosCliente.apellidos}</span>
                                </div>

                                <div className="dato-perfil">
                                    <strong>Tipo de documento:</strong>
                                    <span>{datosCliente.tipoDocumento}</span>
                                </div>

                                <div className="dato-perfil">
                                    <strong>Número de documento:</strong>
                                    <span>{datosCliente.numeroDocumento}</span>
                                </div>

                                <div className="dato-perfil">
                                    <strong>Correo:</strong>
                                    <span>{datosCliente.correo}</span>
                                </div>

                                <div className="dato-perfil">
                                    <strong>Teléfono:</strong>
                                    <span>{datosCliente.telefono}</span>
                                </div>

                                <p className="descuento-aviso">
                                    Se aplicará un descuento del 2%.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="campo-cuenta">
                                    <label htmlFor="compra-nombres">
                                        Nombres
                                    </label>

                                    <input
                                        id="compra-nombres"
                                        name="nombres"
                                        type="text"
                                        value={datos.nombres}
                                        onChange={manejarCambio}
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="compra-apellidos">
                                        Apellidos
                                    </label>

                                    <input
                                        id="compra-apellidos"
                                        name="apellidos"
                                        type="text"
                                        value={datos.apellidos}
                                        onChange={manejarCambio}
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="compra-tipo-documento">
                                        Tipo de documento
                                    </label>

                                    <SelectorPersonalizado
                                        id="compra-tipo-documento"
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
                                    <label htmlFor="compra-numero-documento">
                                        Número de documento
                                    </label>

                                    <input
                                        id="compra-numero-documento"
                                        name="numeroDocumento"
                                        type="text"
                                        value={datos.numeroDocumento}
                                        onChange={manejarCambio}
                                        maxLength={
                                            datos.tipoDocumento === "DNI"
                                                ? 8
                                                : datos.tipoDocumento === "Carné de extranjería"
                                                    ? 9
                                                    : 12
                                        }
                                        placeholder={
                                            datos.tipoDocumento === "DNI"
                                                ? "8 números"
                                                : datos.tipoDocumento === "Carné de extranjería"
                                                    ? "9 números"
                                                    : "6 a 12 caracteres"
                                        }
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="compra-correo">
                                        Correo electrónico
                                    </label>

                                    <input
                                        id="compra-correo"
                                        name="correo"
                                        type="email"
                                        value={datos.correo}
                                        onChange={manejarCambio}
                                        required
                                    />
                                </div>

                                <div className="campo-cuenta">
                                    <label htmlFor="compra-telefono">
                                        Teléfono
                                    </label>

                                    <input
                                        id="compra-telefono"
                                        name="telefono"
                                        type="tel"
                                        value={datos.telefono}
                                        onChange={manejarCambio}
                                        maxLength={9}
                                        placeholder="9 dígitos"
                                        required
                                    />
                                </div>
                            </>
                        )}

                        {/* DIRECCIÓN DE ENTREGA */}
                        <div className="datos-entrega">
                            <h2>Dirección de entrega</h2>

                            <p className="cuenta-descripcion">
                                Indica dónde deseas recibir tu motocicleta.
                            </p>

                            <div className="campo-cuenta">
                                <label htmlFor="departamento">
                                    Departamento
                                </label>

                                <SelectorPersonalizado
                                    id="departamento"
                                    name="departamento"
                                    value={datos.departamento}
                                    onChange={manejarCambioDepartamento}
                                    placeholder="Selecciona un departamento"
                                    required
                                    options={departamentos.map(departamento => ({
                                        value: departamento.departamento,
                                        label: departamento.departamento
                                    }))}
                                />
                            </div>

                            <div className="campo-cuenta">
                                <label htmlFor="provincia">
                                    Provincia
                                </label>

                                <SelectorPersonalizado
                                    id="provincia"
                                    name="provincia"
                                    value={datos.provincia}
                                    onChange={manejarCambioProvincia}
                                    placeholder="Selecciona una provincia"
                                    disabled={!datos.departamento}
                                    required
                                    options={provinciasDisponibles.map(provincia => ({
                                        value: provincia.provincia,
                                        label: provincia.provincia
                                    }))}
                                />
                            </div>

                            <div className="campo-cuenta">
                                <label htmlFor="distrito">
                                    Distrito
                                </label>

                                <SelectorPersonalizado
                                    id="distrito"
                                    name="distrito"
                                    value={datos.distrito}
                                    onChange={manejarCambio}
                                    placeholder="Selecciona un distrito"
                                    disabled={!datos.provincia}
                                    required
                                    options={distritosDisponibles.map(distrito => ({
                                        value: distrito.distrito,
                                        label: distrito.distrito
                                    }))}
                                />
                            </div>

                            <div className="campo-cuenta">
                                <label htmlFor="direccion">
                                    Dirección
                                </label>

                                <input
                                    id="direccion"
                                    name="direccion"
                                    type="text"
                                    value={datos.direccion}
                                    onChange={manejarCambio}
                                    placeholder="Avenida, calle, número, etc."
                                    required
                                />
                            </div>

                            <div className="campo-cuenta">
                                <label htmlFor="referencia">
                                    Referencia
                                </label>

                                <input
                                    id="referencia"
                                    name="referencia"
                                    type="text"
                                    value={datos.referencia}
                                    onChange={manejarCambio}
                                    placeholder="Referencia para ubicar la dirección"
                                />
                            </div>
                        </div>
                    </div>

                    {/* RESUMEN DEL PEDIDO */}
                    <aside className="finalizar-resumen">
                        <h2>Resumen de tu pedido</h2>

                        {productosCarrito.map(producto => (
                            <div
                                className="finalizar-producto"
                                key={producto.id}
                            >
                                <img
                                    src={producto.imagen}
                                    alt={producto.nombre}
                                />

                                <div>
                                    <strong>{producto.nombre}</strong>

                                    <p>
                                        Cantidad: {producto.cantidad}
                                    </p>

                                    <span>
                                        {formatoSoles(producto.subtotal)}
                                    </span>
                                </div>
                            </div>
                        ))}

                        <div className="resumen-fila">
                            <span>Unidades:</span>
                            <strong>{cantidadTotal}</strong>
                        </div>

                        <div className="resumen-fila">
                            <span>Subtotal:</span>
                            <strong>{formatoSoles(totalCarrito)}</strong>
                        </div>

                        <div className="resumen-fila">
                            <span>Descuento:</span>
                            <strong>- {formatoSoles(descuento)}</strong>
                        </div>

                        <div className="resumen-total">
                            <span>Total a pagar:</span>
                            <strong>{formatoSoles(totalFinal)}</strong>
                        </div>

                        {/* MÉTODOS DE PAGO */}
                        <div className="metodos-pago">
                            <h2>Método de pago</h2>

                            <p>
                                Selecciona una modalidad de pago simulada.
                            </p>

                            {metodosPago.map(metodo => (
                                <label
                                    className="metodo-pago-opcion"
                                    key={metodo.id}
                                >
                                    <input
                                        type="radio"
                                        name="metodoPago"
                                        value={metodo.id}
                                        checked={metodoPago === metodo.id}
                                        onChange={() => setMetodoPago(metodo.id)}
                                    />

                                    <span>{metodo.nombre}</span>
                                </label>
                            ))}

                            <p className="compra-aviso">
                                No ingreses números de tarjeta, claves
                                ni códigos bancarios. No se realizará
                                ningún cobro.
                            </p>
                        </div>

                        <button
                            type="submit"
                            className="boton finalizar-confirmar"
                        >
                            Confirmar pedido simulado
                        </button>

                        {mensaje && (
                            <p className="mensaje-cuenta" role="alert">
                                {mensaje}
                            </p>
                        )}

                        <Link
                            to="/carrito"
                            className="carrito-seguir-comprando"
                        >
                            Volver al carrito
                        </Link>
                    </aside>
                </div>
            </form>
        </section>
    );
}

export default FinalizarCompra;
