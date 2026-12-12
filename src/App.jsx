import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AutoContext";
import { CarritoProvider } from "./context/CarritoContext";

import Header from "./components/Header";

import "./styles/Moto.css";
import "./styles/paginas/Informativas.css";
import "./styles/paginas/Catalogo.css";
import "./styles/paginas/DetalleMotocicleta.css";
import "./styles/paginas/Cuenta.css";
import "./styles/paginas/Carrito.css";
import "./styles/paginas/FinalizarCompra.css";
import "./styles/paginas/Comprobante.css";
import "./styles/paginas/Responsive.css";

import Inicio from "./pages/Inicio";
import Catalogo from "./pages/Catalogo";
import DetalleMotocicleta from "./pages/DetalleMotocicleta";
import Nosotros from "./pages/Nosotros";
import Ayuda from "./pages/Ayuda";
import Contacto from "./pages/Contacto";
import Cuenta from "./pages/Cuenta";
import Carrito from "./pages/Carrito";
import FinalizarCompra from "./pages/FinalizarCompra";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <CarritoProvider>
                    <Header />

                    <main>
                        <Routes>
                            <Route path="/" element={<Inicio />} />

                            <Route path="/catalogo" element={<Catalogo />} />

                            <Route
                                path="/motocicleta/:id"
                                element={<DetalleMotocicleta />}
                            />

                            <Route path="/nosotros" element={<Nosotros />} />

                            <Route path="/ayuda" element={<Ayuda />} />

                            <Route path="/contacto" element={<Contacto />} />

                            <Route path="/cuenta" element={<Cuenta />} />

                            <Route path="/carrito" element={<Carrito />} />

                            <Route
                                path="/finalizar-compra"
                                element={<FinalizarCompra />}
                            />
                        </Routes>
                    </main>
                </CarritoProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
