
import { useEffect, useRef, useState } from "react";

function SelectorPersonalizado({
    id,
    name,
    value,
    options,
    onChange,
    placeholder = "Selecciona una opción",
    disabled = false,
    required = false
}) {
    const [abierto, setAbierto] = useState(false);
    const contenedorRef = useRef(null);

    // Cerrar al hacer clic fuera del selector.
    useEffect(() => {
        const manejarClicExterior = (evento) => {
            if (
                contenedorRef.current &&
                !contenedorRef.current.contains(evento.target)
            ) {
                setAbierto(false);
            }
        };

        const manejarTecla = (evento) => {
            if (evento.key === "Escape") {
                setAbierto(false);
            }
        };

        document.addEventListener("mousedown", manejarClicExterior);
        document.addEventListener("keydown", manejarTecla);

        return () => {
            document.removeEventListener("mousedown", manejarClicExterior);
            document.removeEventListener("keydown", manejarTecla);
        };
    }, []);

    const opcionSeleccionada = options.find(
        opcion => opcion.value === value
    );

    const seleccionarOpcion = (opcion) => {
        // Mantiene la compatibilidad con los manejadores actuales.
        onChange({
            target: {
                name,
                value: opcion.value
            }
        });

        setAbierto(false);
    };

    return (
        <div
            className={`selector-personalizado ${abierto ? "abierto" : ""}`}
            ref={contenedorRef}
        >
            <button
                type="button"
                id={id}
                className="selector-personalizado-boton"
                aria-haspopup="listbox"
                aria-expanded={abierto}
                disabled={disabled}
                onClick={() => setAbierto(anterior => !anterior)}
            >
                <span>
                    {opcionSeleccionada?.label || placeholder}
                </span>

                <span className="selector-personalizado-flecha">
                    {abierto ? "▲" : "▼"}
                </span>
            </button>

            {abierto && (
                <div
                    className="selector-personalizado-lista"
                    role="listbox"
                    aria-labelledby={id}
                >
                    {required && (
                        <button
                            type="button"
                            className={
                                value === ""
                                    ? "selector-personalizado-opcion seleccionada"
                                    : "selector-personalizado-opcion"
                            }
                            role="option"
                            aria-selected={value === ""}
                            onClick={() => seleccionarOpcion({
                                value: "",
                                label: placeholder
                            })}
                        >
                            {placeholder}
                        </button>
                    )}

                    {options.map(opcion => (
                        <button
                            type="button"
                            key={opcion.value}
                            className={
                                value === opcion.value
                                    ? "selector-personalizado-opcion seleccionada"
                                    : "selector-personalizado-opcion"
                            }
                            role="option"
                            aria-selected={value === opcion.value}
                            onClick={() => seleccionarOpcion(opcion)}
                        >
                            {opcion.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SelectorPersonalizado;
