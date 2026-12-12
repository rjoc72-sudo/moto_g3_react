
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Header() {
    const {
        usuario,
        cargando,
        cerrarSesionGlobal
    } = useAuth();

    const navigate = useNavigate();

    const manejarCerrarSesion = () => {
        cerrarSesionGlobal();
        navigate("/");
    };

    return (
        <header className="encabezado">

            <NavLink to="/" className="logo">
                MOTO <span>G3</span>
            </NavLink>

            <nav className="navegacion">

                <NavLink to="/">Inicio</NavLink>
                <NavLink to="/catalogo">Catálogo</NavLink>
                <NavLink to="/nosotros">Nosotros</NavLink>
                <NavLink to="/ayuda">Ayuda</NavLink>
                <NavLink to="/contacto">Contacto</NavLink>

                <NavLink to="/cuenta">Mi cuenta</NavLink>

                <NavLink to="/carrito">Carrito</NavLink>

                {!cargando && usuario && (
                    <button
                        type="button"
                        className="boton-cerrar-sesion"
                        onClick={manejarCerrarSesion}
                    >
                        Cerrar sesión
                    </button>
                )}

            </nav>

        </header>
    );
}

export default Header;
