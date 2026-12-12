// ==========================================
// IMÁGENES DE MOTOCICLETAS
// ==========================================

// PULSAR
import pulsarNS125 from "../assets/pulsar-ns125.jpg";
import pulsar150Neon from "../assets/pulsar-150-neon.jpg";
import pulsar150R from "../assets/pulsar-150r.jpg";
import pulsarNS160 from "../assets/pulsar-ns160.jpg";
import pulsar180Neon from "../assets/pulsar-180-neon.jpg";
import pulsarNS200 from "../assets/pulsar-ns200.jpg";
import pulsarRS200 from "../assets/pulsar-rs200.jpg";
import pulsarN250 from "../assets/pulsar-n250.jpg";

// DOMINAR
import dominar250 from "../assets/dominar-250.jpg";
import dominar400 from "../assets/dominar-400.jpg";

// DISCOVER Y BOXER
import discover125 from "../assets/discover-125.jpg";
import boxerCargo from "../assets/boxer-cargo.jpg";

// ==========================================
// CATÁLOGO CENTRAL DE MOTOCICLETAS
// ==========================================

export const motocicletas = [
    {
        id: "pulsar-ns-125",
        nombre: "Pulsar NS 125",
        linea: "Pulsar",
        imagen: pulsarNS125,
        precio: 6712,
        tipoPrecio: "referencial",
        fichaTecnica: {
            cilindrada: "124.4 cc",
            motor: "4 tiempos, monocilíndrico, DTS-i",
            potencia: "11.8 HP @ 8500 rpm",
            torque: "10.75 Nm @ 6500 rpm",
            transmision: "5 velocidades",
            frenos: "Disco delantero 240 mm / tambor trasero 130 mm"
        }
    },
    {
        id: "pulsar-150-neon",
        nombre: "Pulsar 150 Neon",
        linea: "Pulsar",
        imagen: pulsar150Neon,
        precio: 8107,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "149.5 cc",
            motor: "4 tiempos, monocilíndrico, refrigerado por aire",
            potencia: "13.8 HP",
            torque: "13.4 Nm",
            transmision: "Pendiente de confirmar",
            frenos: "Disco delantero 240 mm / disco trasero 230 mm"
        }
    },
    {
        id: "pulsar-150-r",
        nombre: "Pulsar 150 R",
        linea: "Pulsar",
        imagen: pulsar150R,
        precio: 8816,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "149.5 cc",
            motor: "4 tiempos, monocilíndrico, enfriado por aire",
            potencia: "14 PS @ 8000 rpm",
            torque: "13.4 Nm @ 6000 rpm",
            transmision: "5 velocidades",
            frenos: "Pendiente de confirmar"
        }
    },
    {
        id: "pulsar-ns-160",
        nombre: "Pulsar NS 160",
        linea: "Pulsar",
        imagen: pulsarNS160,
        precio: 10800,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "160.3 cc",
            motor: "4 tiempos, refrigerado por aire",
            potencia: "15.3 HP",
            torque: "14.2 Nm",
            transmision: "Pendiente de confirmar",
            frenos: "Disco delantero 280 mm / disco trasero 230 mm"
        }
    },
    {
        id: "pulsar-180-neon",
        nombre: "Pulsar 180 Neon",
        linea: "Pulsar",
        imagen: pulsar180Neon,
        precio: 9120,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "178.6 cc",
            motor: "Monocilíndrico, 4 tiempos, DTS-i, carburado",
            potencia: "17 HP",
            torque: "14.52 Nm",
            transmision: "Pendiente de confirmar",
            frenos: "Disco delantero 280 mm / disco trasero 230 mm"
        }
    },
    {
        id: "pulsar-ns-200",
        nombre: "Pulsar NS 200",
        linea: "Pulsar",
        imagen: pulsarNS200,
        precio: 12500,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "199.5 cc",
            motor: "Monocilíndrico, 4 tiempos, refrigeración líquida, carburado",
            potencia: "23.2 HP",
            torque: "18.3 Nm",
            transmision: "Pendiente de confirmar",
            frenos: "Disco delantero 300 mm / disco trasero 230 mm"
        }
    },
    {
        id: "pulsar-rs-200",
        nombre: "Pulsar RS 200",
        linea: "Pulsar",
        imagen: pulsarRS200,
        precio: 15403,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "199.5 cc",
            motor: "Monocilíndrico, 4 tiempos, DTS-i Triple Spark, inyección electrónica",
            potencia: "24.5 PS @ 9750 rpm",
            torque: "18.6 Nm @ 8000 rpm",
            transmision: "6 velocidades",
            frenos: "Disco delantero 300 mm con ABS / disco trasero 230 mm"
        }
    },
    {
        id: "pulsar-n-250",
        nombre: "Pulsar N 250",
        linea: "Pulsar",
        imagen: pulsarN250,
        precio: 13129,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "249.1 cc",
            motor: "Pendiente de confirmar",
            potencia: "24.2 HP",
            torque: "21.5 Nm",
            transmision: "Pendiente de confirmar",
            frenos: "Pendiente de confirmar"
        }
    },
    {
        id: "dominar-250",
        nombre: "Dominar 250",
        linea: "Dominar",
        imagen: dominar250,
        precio: 14564,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "249 cc",
            motor: "Monocilíndrico, 4 tiempos, DOHC, inyección electrónica, refrigeración líquida",
            potencia: "26.6 HP @ 8500 rpm",
            torque: "23.5 Nm @ 6500 rpm",
            transmision: "6 velocidades",
            frenos: "Disco delantero 300 mm ABS / disco trasero 230 mm ABS"
        }
    },
    {
        id: "dominar-400",
        nombre: "Dominar 400",
        linea: "Dominar",
        imagen: dominar400,
        precio: 18062,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "373.3 cc",
            motor: "Monocilíndrico, 4 tiempos, DOHC, inyección electrónica, refrigeración líquida",
            potencia: "39.5 HP",
            torque: "35 Nm",
            transmision: "6 velocidades",
            frenos: "Disco delantero 320 mm ABS / disco trasero 230 mm ABS"
        }
    },
    {
        id: "discover-125",
        nombre: "Discover 125",
        linea: "Discover",
        imagen: discover125,
        precio: 6057,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "124.6 cc",
            motor: "Monocilíndrico, 4 tiempos, 4 válvulas DTS-i, refrigeración por aire, carburador",
            potencia: "12.8 HP",
            torque: "10.8 Nm",
            transmision: "5 velocidades",
            frenos: "Disco delantero / tambor trasero"
        }
    },
    {
        id: "boxer-cargo-150x",
        nombre: "Boxer Cargo 150X",
        linea: "Boxer",
        imagen: boxerCargo,
        precio: 5697,
        tipoPrecio: "Referencial",
        fichaTecnica: {
            cilindrada: "144.8 cc",
            motor: "Monocilíndrico, 4 tiempos, 2 válvulas, refrigeración por aire, carburador",
            potencia: "11.8 HP",
            torque: "12.5 Nm",
            transmision: "Pendiente de confirmar",
            frenos: "Disco delantero 240 mm / tambor trasero 130 mm"
        }
    }
];
