
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motocicletas } from "../data/motocicletas";

function DetalleMotocicleta() {
    const { id } = useParams();

    // Controlar la ampliación de la imagen
    const [imagenAmpliada, setImagenAmpliada] = useState(false);

    const moto = motocicletas.find(
        (motocicleta) => motocicleta.id === id
    );

    if (!moto) {
        return (
            <section className="seccion">
                <h1>Motocicleta no encontrada</h1>
                <Link to="/catalogo" className="boton">
                    Volver al catálogo
                </Link>
            </section>
        );
    }

    return (
        <>
            <section className="seccion detalle-motocicleta">

                <div className="detalle-imagen">
                    <img
                        src={moto.imagen}
                        alt={moto.nombre}
                        onClick={() => setImagenAmpliada(true)}
                        title="Pulsa para ampliar la imagen"
                    />
                </div>

                <div className="detalle-informacion">

                    <span translate="no">{moto.linea}</span>

                    <h1 translate="no">{moto.nombre}</h1>

                    <p className="descripcion-moto">
                        Especificaciones principales del modelo.
                    </p>

                    <h2>Precio de venta</h2>

                    <p>
                        {moto.precio !== null
                            ? `S/ ${moto.precio.toLocaleString("es-PE")}`
                            : "Precio por confirmar"}
                    </p>

                    <h2>Características técnicas</h2>

                    <div className="ficha-tecnica">

                        <div className="fila-tecnica">
                            <strong>Cilindrada</strong>
                            <span>{moto.fichaTecnica.cilindrada}</span>
                        </div>

                        <div className="fila-tecnica">
                            <strong>Motor</strong>
                            <span>{moto.fichaTecnica.motor}</span>
                        </div>

                        <div className="fila-tecnica">
                            <strong>Potencia</strong>
                            <span>{moto.fichaTecnica.potencia}</span>
                        </div>

                        <div className="fila-tecnica">
                            <strong>Torque</strong>
                            <span>{moto.fichaTecnica.torque}</span>
                        </div>

                        <div className="fila-tecnica">
                            <strong>Transmisión</strong>
                            <span>{moto.fichaTecnica.transmision}</span>
                        </div>

                        <div className="fila-tecnica">
                            <strong>Frenos</strong>
                            <span>{moto.fichaTecnica.frenos}</span>
                        </div>

                    </div>

                    <Link to="/catalogo" className="boton">
                        Volver al catálogo
                    </Link>

                </div>

            </section>

            {/* VISOR DE IMAGEN AMPLIADA */}

            {imagenAmpliada && (
                <div
                    className="visor-imagen"
                    onClick={() => setImagenAmpliada(false)}
                >

                    <button
                        type="button"
                        className="cerrar-imagen"
                        onClick={() => setImagenAmpliada(false)}
                        aria-label="Cerrar imagen"
                    >
                        ×
                    </button>

                    <img
                        src={moto.imagen}
                        alt={moto.nombre}
                        onClick={(e) => e.stopPropagation()}
                    />

                </div>
            )}

        </>
    );
}

export default DetalleMotocicleta;
