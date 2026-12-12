
import { useState } from "react";

function Contacto() {
    const [formulario, setFormulario] = useState({
        nombres: "",
        apellidos: "",
        correo: "",
        telefono: "",
        motivo: "",
        mensaje: ""
    });

    const [confirmacion, setConfirmacion] = useState("");

    // Actualizar y restringir los campos.
    const manejarCambio = (e) => {
        const { name, value } = e.target;
        let valor = value;

        // Nombres y apellidos: solo letras y espacios.
        if (name === "nombres" || name === "apellidos") {
            valor = value.replace(/[^\p{L}\s]/gu, "");
        }

        // Teléfono: solo números y máximo 9 dígitos.
        if (name === "telefono") {
            valor = value.replace(/\D/g, "").slice(0, 9);
        }

        // Correo: evitar espacios al inicio.
        if (name === "correo") {
            valor = value.trimStart();
        }

        setFormulario(anterior => ({
            ...anterior,
            [name]: valor
        }));

        setConfirmacion("");
    };

    // Validar antes de enviar.
    const manejarEnvio = (e) => {
        e.preventDefault();

        const nombres = formulario.nombres.trim();
        const apellidos = formulario.apellidos.trim();
        const correo = formulario.correo.trim();
        const telefono = formulario.telefono;

        const reglaNombres = /^[\p{L}\s]+$/u;
        const reglaCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const reglaTelefono = /^9[0-9]{8}$/;

        if (!reglaNombres.test(nombres)) {
            setConfirmacion("Los nombres solo deben contener letras y espacios.");
            return;
        }

        if (!reglaNombres.test(apellidos)) {
            setConfirmacion("Los apellidos solo deben contener letras y espacios.");
            return;
        }

        if (!reglaCorreo.test(correo)) {
            setConfirmacion("Ingresa un correo electrónico válido.");
            return;
        }

        if (!reglaTelefono.test(telefono)) {
            setConfirmacion("El teléfono debe comenzar con 9 y contener exactamente 9 números.");
            return;
        }

        if (!formulario.motivo) {
            setConfirmacion("Selecciona un motivo de consulta.");
            return;
        }

        if (!formulario.mensaje.trim()) {
            setConfirmacion("Escribe tu mensaje antes de continuar.");
            return;
        }

        setConfirmacion(
            "Formulario completado correctamente. Esta versión de MOTO G3 es una demostración y todavía no envía los datos a un servidor."
        );

        setFormulario({
            nombres: "",
            apellidos: "",
            correo: "",
            telefono: "",
            motivo: "",
            mensaje: ""
        });
    };

    return (
        <section className="seccion pagina-contacto">

            <div className="contacto-portada">
                <span className="etiqueta">
                    ESTAMOS PARA ATENDERTE
                </span>

                <h1>Contacto</h1>

                <p>
                    ¿Tienes alguna consulta sobre nuestras motocicletas?
                    Escríbenos mediante el siguiente formulario.
                </p>
            </div>

            <div className="contacto-contenido">

                <div className="contacto-informacion">

                    <h2>Comunícate con nosotros</h2>

                    <p>
                        En MOTO G3 estamos interesados en conocer
                        tus consultas y brindarte orientación sobre
                        nuestros modelos.
                    </p>

                    <div className="contacto-dato">
                        <h3>Información</h3>
                        <p>Atención al cliente MOTO G3</p>
                    </div>

                    <div className="contacto-dato">
                        <h3>Consultas</h3>
                        <p>Información sobre motocicletas Bajaj.</p>
                    </div>

                    <div className="contacto-dato">
                        <h3>Ubicación</h3>
                        <p>Perú</p>
                    </div>

                </div>

                <div className="contacto-formulario">

                    <h2>Envíanos un mensaje</h2>

                    <form onSubmit={manejarEnvio}>

                        <div className="grupo-campos">

                            <div className="campo-contacto">
                                <label htmlFor="nombres">
                                    Nombres
                                </label>

                                <input
                                    type="text"
                                    id="nombres"
                                    name="nombres"
                                    value={formulario.nombres}
                                    onChange={manejarCambio}
                                    placeholder="Ingresa tus nombres"
                                    autoComplete="given-name"
                                    required
                                />
                            </div>

                            <div className="campo-contacto">
                                <label htmlFor="apellidos">
                                    Apellidos
                                </label>

                                <input
                                    type="text"
                                    id="apellidos"
                                    name="apellidos"
                                    value={formulario.apellidos}
                                    onChange={manejarCambio}
                                    placeholder="Ingresa tus apellidos"
                                    autoComplete="family-name"
                                    required
                                />
                            </div>

                        </div>

                        <div className="campo-contacto">
                            <label htmlFor="correo">
                                Correo electrónico
                            </label>

                            <input
                                type="email"
                                id="correo"
                                name="correo"
                                value={formulario.correo}
                                onChange={manejarCambio}
                                placeholder="ejemplo@correo.com"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="campo-contacto">
                            <label htmlFor="telefono">
                                Teléfono
                            </label>

                            <input
                                type="tel"
                                id="telefono"
                                name="telefono"
                                value={formulario.telefono}
                                onChange={manejarCambio}
                                placeholder="9 dígitos"
                                maxLength={9}
                                inputMode="numeric"
                                autoComplete="tel"
                                required
                            />
                        </div>

                        <div className="campo-contacto">
                            <label htmlFor="motivo">
                                Motivo de consulta
                            </label>

                            <select
                                id="motivo"
                                name="motivo"
                                value={formulario.motivo}
                                onChange={manejarCambio}
                                required
                            >
                                <option value="">
                                    Selecciona un motivo
                                </option>

                                <option value="Informacion de modelos">
                                    Información de modelos
                                </option>

                                <option value="Precios">
                                    Consulta de precios
                                </option>

                                <option value="Compra">
                                    Proceso de compra
                                </option>

                                <option value="Otro">
                                    Otros motivos
                                </option>
                            </select>
                        </div>

                        <div className="campo-contacto">
                            <label htmlFor="mensaje">
                                Mensaje
                            </label>

                            <textarea
                                id="mensaje"
                                name="mensaje"
                                value={formulario.mensaje}
                                onChange={manejarCambio}
                                placeholder="Escribe tu consulta..."
                                rows="5"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="boton"
                        >
                            Enviar mensaje
                        </button>

                        {confirmacion && (
                            <p className="mensaje-confirmacion" role="status">
                                {confirmacion}
                            </p>
                        )}

                    </form>

                </div>

            </div>

        </section>
    );
}

export default Contacto;
