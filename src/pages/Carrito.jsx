
import { Link } from "react-router-dom";
import { useCarrito } from "../context/useCarrito";

function Carrito() {

    const {
        productosCarrito,
        cantidadTotal,
        totalCarrito,
        modificarCantidad,
        eliminarDelCarrito,
        vaciarCarrito
    } = useCarrito();

    return (
        <section className="seccion pagina-carrito">

            <div className="carrito-portada">
                <span className="etiqueta">
                    TU SELECCIÓN MOTO G3
                </span>

                <h1>Carrito de compras</h1>

                <p>
                    Revisa las motocicletas que has seleccionado.
                </p>
            </div>

            {productosCarrito.length === 0 ? (

                <div className="carrito-vacio">

                    <h2>Tu carrito está vacío</h2>

                    <p>
                        Todavía no has agregado ninguna motocicleta.
                    </p>

                    <Link to="/catalogo" className="boton">
                        Explorar motocicletas
                    </Link>

                </div>

            ) : (

                <div className="carrito-contenedor">

                    <div className="carrito-productos">

                        {productosCarrito.map((producto) => (

                            <article
                                className="carrito-producto"
                                key={producto.id}
                            >

                                <div className="carrito-imagen">
                                    <img
                                        src={producto.imagen}
                                        alt={producto.nombre}
                                    />
                                </div>

                                <div className="carrito-detalle">

                                    <h2>{producto.nombre}</h2>

                                    <p>
                                        Precio unitario:
                                        {" "}
                                        S/ {producto.precio.toLocaleString("es-PE")}
                                    </p>

                                    <p className="carrito-subtotal">
                                        Subtotal:
                                        {" "}
                                        S/ {producto.subtotal.toLocaleString("es-PE")}
                                    </p>

                                    <div className="carrito-cantidad">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                modificarCantidad(
                                                    producto.id,
                                                    producto.cantidad - 1
                                                )
                                            }
                                            disabled={producto.cantidad <= 1}
                                        >
                                            −
                                        </button>

                                        <span>{producto.cantidad}</span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                modificarCantidad(
                                                    producto.id,
                                                    producto.cantidad + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        type="button"
                                        className="carrito-eliminar"
                                        onClick={() =>
                                            eliminarDelCarrito(producto.id)
                                        }
                                    >
                                        Eliminar
                                    </button>

                                </div>

                            </article>

                        ))}

                    </div>

                    <aside className="carrito-resumen">

                        <h2>Resumen de compra</h2>

                        <div className="resumen-fila">
                            <span>Motocicletas:</span>
                            <strong>{cantidadTotal}</strong>
                        </div>

                        <div className="resumen-fila">
                            <span>Subtotal:</span>
                            <strong>
                                S/ {totalCarrito.toLocaleString("es-PE")}
                            </strong>
                        </div>

                        <div className="resumen-total">
                            <span>Total:</span>
                            <strong>
                                S/ {totalCarrito.toLocaleString("es-PE")}
                            </strong>
                        </div>

                        <p className="carrito-nota">
                            Precios referenciales sujetos a confirmación.
                        </p>

                        <button
                            type="button"
                            className="boton carrito-vaciar"
                            onClick={vaciarCarrito}
                        >
                            Vaciar carrito
                        </button>

                        <Link
                            to="/finalizar-compra"
                            className="boton carrito-finalizar"
                        >
                            Continuar con la compra
                        </Link>

                        <Link
                            to="/catalogo"
                            className="carrito-seguir-comprando"
                        >
                            Seguir comprando
                        </Link>

                    </aside>

                </div>

            )}

        </section>
    );
}

export default Carrito;
