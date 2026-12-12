
import { useSearchParams, Link } from "react-router-dom";

import { motocicletas } from "../data/motocicletas";
import { useCarrito } from "../context/useCarrito";

function Catalogo() {

    // Leer la línea seleccionada desde la URL.
    const [searchParams, setSearchParams] = useSearchParams();

    // Función para agregar motocicletas al carrito.
    const { agregarAlCarrito } = useCarrito();

    const lineaURL = searchParams.get("linea");

    // Convertir el parámetro URL en el nombre de la línea.
    const lineasValidas = {
        pulsar: "Pulsar",
        dominar: "Dominar",
        discover: "Discover",
        boxer: "Boxer"
    };

    const filtro = lineasValidas[lineaURL?.toLowerCase()] || "Todas";

    // Filtrar las motocicletas.
    const motosFiltradas =
        filtro === "Todas"
            ? motocicletas
            : motocicletas.filter((moto) => moto.linea === filtro);

    // Cambiar el filtro al seleccionar un botón.
    const seleccionarLinea = (linea) => {
        if (linea === "Todas") {
            setSearchParams({});
        } else {
            setSearchParams({ linea: linea.toLowerCase() });
        }
    };

    // Agregar una motocicleta al carrito.
    const manejarAgregar = (moto) => {
        agregarAlCarrito(moto.id);
    };

    return (
        <section className="seccion catalogo">

            <div className="catalogo-titulo">
                <span className="etiqueta">
                    ENCUENTRA TU MOTOCICLETA
                </span>

                <h1>Catálogo Bajaj</h1>

                <p>Descubre nuestros 12 modelos disponibles.</p>
            </div>

            {/* FILTROS */}
            <div className="filtros-catalogo">

                {["Todas", "Pulsar", "Dominar", "Discover", "Boxer"].map(
                    (linea) => (
                        <button
                            key={linea}
                            type="button"
                            className={
                                filtro === linea
                                    ? "filtro activo"
                                    : "filtro"
                            }
                            onClick={() => seleccionarLinea(linea)}
                        >
                            {linea}
                        </button>
                    )
                )}

            </div>

            {/* PRODUCTOS */}
            <div className="rejilla-catalogo">

                {motosFiltradas.map((moto) => (

                    <article
                        className="tarjeta-catalogo"
                        key={moto.id}
                    >

                        <div className="imagen-catalogo">
                            <img
                                src={moto.imagen}
                                alt={moto.nombre}
                            />
                        </div>

                        <div className="datos-catalogo">

                            <h3>{moto.nombre}</h3>

                            <p className="precio-catalogo">
                                {moto.precio !== null
                                    ? `S/ ${moto.precio.toLocaleString("es-PE")}`
                                    : "Por confirmar"}
                            </p>

                            {moto.precio !== null && (
                                <span className="etiqueta-precio">
                                    Precio referencial
                                </span>
                            )}

                            <Link
                                to={`/motocicleta/${moto.id}`}
                                className="boton"
                            >
                                Ver detalle
                            </Link>

                            {moto.precio !== null && (
                                <button
                                    type="button"
                                    className="boton boton-agregar-carrito"
                                    onClick={() => manejarAgregar(moto)}
                                >
                                    Agregar al carrito
                                </button>
                            )}

                        </div>

                    </article>

                ))}

            </div>

        </section>
    );
}

export default Catalogo;
