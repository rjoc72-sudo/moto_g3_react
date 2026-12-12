
import logoMotoG3 from "../assets/logo-moto-g3.png";

function formatoSoles(valor) {
    return valor.toLocaleString("es-PE", {
        style: "currency",
        currency: "PEN",
        minimumFractionDigits: 2
    });
}

function ComprobantePedido({ pedido }) {

    if (!pedido) {
        return null;
    }

    const fecha = new Date(pedido.fecha).toLocaleString("es-PE", {
        dateStyle: "long",
        timeStyle: "short"
    });

    return (
        <section className="comprobante-documento">

            {/* CABECERA */}
            <header className="comprobante-header">

                <div className="comprobante-marca">
                    <img
                        src={logoMotoG3}
                        alt="Logotipo MOTO G3"
                    />

                    <div>
                        <h2>MOTO G3</h2>
                        <p>TIENDA DE MOTOCICLETAS BAJAJ</p>
                    </div>
                </div>

                <div className="comprobante-estado">
                    <strong>PEDIDO REGISTRADO</strong>
                    <span>Documento interno</span>
                </div>

            </header>

            <div className="comprobante-titulo">
                <h1>COMPROBANTE DE PEDIDO</h1>
                <p>Constancia de compra simulada</p>
            </div>

            {/* IDENTIFICACIÓN */}
            <div className="comprobante-identificacion">

                <div>
                    <span>NÚMERO DE PEDIDO</span>
                    <strong>{pedido.numero}</strong>
                </div>

                <div>
                    <span>FECHA DE REGISTRO</span>
                    <strong>{fecha}</strong>
                </div>

            </div>

            {/* CLIENTE */}

            <section className="comprobante-bloque">

                <h3>01. DATOS DEL COMPRADOR</h3>

                <div className="comprobante-grid">

                    <div>
                        <span>Nombre completo</span>
                        <strong>
                            {pedido.cliente.nombres}{" "}
                            {pedido.cliente.apellidos}
                        </strong>
                    </div>

                    <div>
                        <span>Tipo de documento</span>
                        <strong>
                            {pedido.cliente.tipoDocumento || "No especificado"}
                        </strong>
                    </div>

                    <div>
                        <span>Número de documento</span>
                        <strong>
                            {pedido.cliente.numeroDocumento || pedido.cliente.dni || "No especificado"}
                        </strong>
                    </div>

                    <div>
                        <span>Correo electrónico</span>
                        <strong>{pedido.cliente.correo}</strong>
                    </div>

                    <div>
                        <span>Teléfono</span>
                        <strong>{pedido.cliente.telefono}</strong>
                    </div>

                    <div>
                        <span>Modalidad de compra</span>
                        <strong>
                            {pedido.modalidad === "registrado"
                                ? "Cliente registrado"
                                : "Visitante"}
                        </strong>
                    </div>

                </div>

            </section>

            {/* ENTREGA */}
            <section className="comprobante-bloque">

                <h3>02. DIRECCIÓN DE ENTREGA</h3>

                <div className="comprobante-direccion">

                    <strong>
                        {pedido.direccionEntrega.direccion}
                    </strong>

                    <p>
                        {pedido.direccionEntrega.distrito},{" "}
                        {pedido.direccionEntrega.provincia},{" "}
                        {pedido.direccionEntrega.departamento}
                    </p>

                    {pedido.direccionEntrega.referencia && (
                        <p>
                            Referencia:{" "}
                            {pedido.direccionEntrega.referencia}
                        </p>
                    )}

                </div>

            </section>

            {/* PRODUCTOS */}
            <section className="comprobante-bloque">

                <h3>03. DETALLE DEL PEDIDO</h3>

                <table className="comprobante-tabla">

                    <thead>
                        <tr>
                            <th>Descripción</th>
                            <th>Cantidad</th>
                            <th>Precio unitario</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>

                    <tbody>
                        {pedido.productos.map(producto => (

                            <tr key={producto.id}>
                                <td>{producto.nombre}</td>
                                <td>{producto.cantidad}</td>
                                <td>{formatoSoles(producto.precio)}</td>
                                <td>{formatoSoles(producto.subtotal)}</td>
                            </tr>

                        ))}
                    </tbody>

                </table>

            </section>

            {/* TOTALES */}
            <section className="comprobante-bloque">

                <h3>04. RESUMEN ECONÓMICO</h3>

                <div className="comprobante-totales">

                    <div>
                        <span>Unidades</span>
                        <strong>{pedido.cantidadTotal}</strong>
                    </div>

                    <div>
                        <span>Subtotal</span>
                        <strong>{formatoSoles(pedido.subtotal)}</strong>
                    </div>

                    <div>
                        <span>Descuento</span>
                        <strong>
                            - {formatoSoles(pedido.descuento)}
                        </strong>
                    </div>

                    <div className="comprobante-total">
                        <span>TOTAL</span>
                        <strong>{formatoSoles(pedido.total)}</strong>
                    </div>

                </div>

            </section>

            {/* PAGO */}
            <section className="comprobante-bloque">

                <h3>05. INFORMACIÓN DE PAGO</h3>

                <div className="comprobante-grid">

                    <div>
                        <span>Método seleccionado</span>
                        <strong>{pedido.metodoPago.nombre}</strong>
                    </div>

                    <div>
                        <span>Modalidad</span>
                        <strong>Simulada</strong>
                    </div>

                    <div>
                        <span>Estado del pago</span>
                        <strong>{pedido.metodoPago.estado}</strong>
                    </div>

                    <div>
                        <span>Estado del pedido</span>
                        <strong>{pedido.estado}</strong>
                    </div>

                </div>

            </section>

            {/* PIE */}
            <footer className="comprobante-footer">

                <strong>MOTO G3 - TIENDA DE MOTOCICLETAS</strong>

                <p>
                    Este documento es una constancia interna de una
                    operación simulada. No constituye boleta ni factura
                    electrónica y no acredita un pago real.
                </p>

            </footer>

            <div className="comprobante-botones no-imprimir">

                <button
                    type="button"
                    className="boton"
                    onClick={() => window.print()}
                >
                    Imprimir comprobante
                </button>

            </div>

        </section>
    );
}

export default ComprobantePedido;
