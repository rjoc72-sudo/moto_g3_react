
import { useEffect, useState } from "react";
import { CarritoContext } from "./CarritoBase";
import { motocicletas } from "../data/motocicletas";

const CLAVE_CARRITO = "motoG3_carrito";

// Recuperar el carrito guardado.
function recuperarCarrito() {
    try {
        const datos = JSON.parse(
            localStorage.getItem(CLAVE_CARRITO) || "[]"
        );

        if (!Array.isArray(datos)) return [];

        return datos
            .filter(item =>
                motocicletas.some(moto => moto.id === item.id) &&
                Number.isInteger(item.cantidad) &&
                item.cantidad > 0
            )
            .map(({ id, cantidad }) => ({ id, cantidad }));

    } catch {
        return [];
    }
}

export function CarritoProvider({ children }) {
    const [carrito, setCarrito] = useState(recuperarCarrito);

    // Guardar el carrito cuando cambie.
    useEffect(() => {
        try {
            localStorage.setItem(
                CLAVE_CARRITO,
                JSON.stringify(carrito)
            );
        } catch (error) {
            console.error("Error al guardar el carrito:", error);
        }
    }, [carrito]);

    // Agregar una motocicleta.
    const agregarAlCarrito = (id) => {
        const motoExiste = motocicletas.some(
            moto => moto.id === id && moto.precio !== null
        );

        if (!motoExiste) return;

        setCarrito(anterior => {
            const productoExiste = anterior.some(item => item.id === id);

            if (productoExiste) {
                return anterior.map(item =>
                    item.id === id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            }

            return [...anterior, { id, cantidad: 1 }];
        });
    };

    // Modificar la cantidad.
    const modificarCantidad = (id, cantidad) => {
        if (!Number.isInteger(cantidad) || cantidad < 1) return;

        setCarrito(anterior =>
            anterior.map(item =>
                item.id === id ? { ...item, cantidad } : item
            )
        );
    };

    // Eliminar una motocicleta.
    const eliminarDelCarrito = (id) => {
        setCarrito(anterior =>
            anterior.filter(item => item.id !== id)
        );
    };

    // Vaciar el carrito.
    const vaciarCarrito = () => {
        setCarrito([]);
    };

    // Obtener los datos completos del catálogo.
    const productosCarrito = carrito
        .map(item => {
            const moto = motocicletas.find(
                producto => producto.id === item.id
            );

            if (!moto) return null;

            return {
                ...moto,
                cantidad: item.cantidad,
                subtotal: moto.precio * item.cantidad
            };
        })
        .filter(Boolean);

    // Calcular unidades e importe total.
    const cantidadTotal = productosCarrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    const totalCarrito = productosCarrito.reduce(
        (total, producto) => total + producto.subtotal,
        0
    );

    const valorContexto = {
        carrito,
        productosCarrito,
        cantidadTotal,
        totalCarrito,
        agregarAlCarrito,
        modificarCantidad,
        eliminarDelCarrito,
        vaciarCarrito
    };

    return (
        <CarritoContext.Provider value={valorContexto}>
            {children}
        </CarritoContext.Provider>
    );
}
