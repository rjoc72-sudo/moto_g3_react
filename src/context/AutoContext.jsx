import { useState } from "react";
import { AuthContext } from "./AuthContext";

const CLAVE_CLIENTES = "motoG3_clientes";
const CLAVE_SESION = "motoG3_sesion";

// Recuperar el usuario guardado al iniciar la aplicación.
function recuperarUsuario() {
    try {
        const correo = localStorage.getItem(CLAVE_SESION);

        if (!correo) return null;

        const clientes = JSON.parse(
            localStorage.getItem(CLAVE_CLIENTES) || "[]"
        );

        const cliente = Array.isArray(clientes)
            ? clientes.find(persona => persona.correo === correo)
            : null;

        if (!cliente) {
            localStorage.removeItem(CLAVE_SESION);
        }

        return cliente || null;

    } catch (error) {
        console.error("Error al recuperar la sesión:", error);
        localStorage.removeItem(CLAVE_SESION);
        return null;
    }
}

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(recuperarUsuario);

    // Iniciar sesión.
    const iniciarSesionGlobal = (cliente) => {
        localStorage.setItem(CLAVE_SESION, cliente.correo);
        setUsuario(cliente);
    };

    // Cerrar sesión.
    const cerrarSesionGlobal = () => {
        localStorage.removeItem(CLAVE_SESION);
        setUsuario(null);
    };

    const valorContexto = {
        usuario,
        cargando: false,
        iniciarSesionGlobal,
        cerrarSesionGlobal
    };

    return (
        <AuthContext.Provider value={valorContexto}>
            {children}
        </AuthContext.Provider>
    );
}
