
function Ayuda() {
    const preguntas = [
        {
            pregunta: "¿Qué motocicletas ofrece MOTO G3?",
            respuesta:
                "Contamos con un catálogo de 12 modelos Bajaj distribuidos en las líneas Pulsar, Dominar, Discover y Boxer."
        },
        {
            pregunta: "¿Cómo puedo conocer el precio de una motocicleta?",
            respuesta:
                "Puedes consultar el precio referencial en el catálogo y acceder al detalle de cada modelo para conocer más información."
        },
        {
            pregunta: "¿Cómo puedo conocer las características técnicas?",
            respuesta:
                "Selecciona una motocicleta en el catálogo y pulsa Ver detalle. Allí encontrarás su ficha técnica."
        },
        {
            pregunta: "¿Cómo puedo realizar una compra?",
            respuesta:
                "Puedes seleccionar una motocicleta, consultar sus detalles y continuar con el proceso de compra mediante el carrito."
        },
        {
            pregunta: "¿Necesito registrarme para comprar?",
            respuesta:
                "MOTO G3 contempla la compra como cliente registrado o visitante."
        },
        {
            pregunta: "¿Los precios son definitivos?",
            respuesta:
                "Los precios mostrados son referenciales y pueden estar sujetos a confirmación."
        }
    ];

    return (
        <section className="seccion pagina-ayuda">

            <div className="ayuda-portada">
                <span className="etiqueta">
                    ESTAMOS PARA AYUDARTE
                </span>

                <h1>Centro de ayuda</h1>

                <p>
                    Encuentra respuestas a las preguntas más frecuentes
                    sobre nuestros modelos y el proceso de compra.
                </p>
            </div>

            <div className="ayuda-contenido">

                <h2>Preguntas frecuentes</h2>

                <div className="lista-preguntas">

                    {preguntas.map((item, index) => (
                        <details className="pregunta-ayuda" key={index}>
                            <summary>
                                {item.pregunta}
                            </summary>

                            <p>{item.respuesta}</p>
                        </details>
                    ))}

                </div>

                <div className="ayuda-contacto">
                    <h2>¿Necesitas más información?</h2>

                    <p>
                        Si tienes alguna consulta adicional,
                        puedes comunicarte con nosotros mediante
                        nuestra sección de contacto.
                    </p>
                </div>

            </div>

        </section>
    );
}

export default Ayuda;
