import { Link } from "react-router-dom";
import pulsar200 from "../assets/pulsar-ns200.jpg";
import dominar400 from "../assets/dominar-400.jpg";
import boxerCargo from "../assets/boxer-cargo.jpg";
import bannerMotoG3 from "../assets/moto-g3-nosotros.jpg";

function Inicio() {
    return (
        <section className="seccion">

            {/* PRIMERA PANTALLA: BANNER PRINCIPAL */}

            <div className="banner">

                <div className="banner-texto">

                    <span className="etiqueta">
                        POTENCIA. ESTILO. ACTITUD.
                    </span>

                    <h1>DOMINA CADA CAMINO.</h1>

                    <p>
                        Descubre la línea Bajaj y encuentra
                        la motocicleta que va contigo.
                    </p>

                    <a href="/catalogo" className="boton">
                        VER CATÁLOGO
                    </a>

                </div>

                <div className="banner-imagen">

                    <img
                        src={bannerMotoG3}
                        alt="MOTO G3 - Tienda de motocicletas"
                    />

                </div>

            </div>

            {/* SEGUNDA PANTALLA: MODELOS DESTACADOS */}

            <section className="bloque-destacados">

                <h2>Modelos destacados</h2>

                <div className="rejilla-productos">

                    <article className="producto">

                        <img src={pulsar200} alt="Pulsar NS 200" />

                        <h3>Pulsar NS 200</h3>

                        <p>Precio referencial</p>

                        <a href="/catalogo" className="boton">
                            Ver detalle
                        </a>

                    </article>

                    <article className="producto">

                        <img src={dominar400} alt="Dominar 400" />

                        <h3>Dominar 400</h3>

                        <p>Precio referencial</p>

                        <a href="/catalogo" className="boton">
                            Ver detalle
                        </a>

                    </article>

                    <article className="producto">

                        <img src={boxerCargo} alt="Boxer Cargo 150X" />

                        <h3>Boxer Cargo 150X</h3>

                        <p>Precio referencial</p>

                        <a href="/catalogo" className="boton">
                            Ver detalle
                        </a>

                    </article>

                </div>

                {/* LÍNEAS BAJAJ */}

                <h2>Explora las líneas Bajaj</h2>

                <div className="lineas">

                    <Link to="/catalogo?linea=pulsar">
                        PULSAR
                    </Link>

                    <Link to="/catalogo?linea=dominar">
                        DOMINAR
                    </Link>

                    <Link to="/catalogo?linea=discover">
                        DISCOVER
                    </Link>

                    <Link to="/catalogo?linea=boxer">
                        BOXER
                    </Link>

                </div>

            </section>

        </section>
    );
}

export default Inicio;
