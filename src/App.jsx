import { useState } from "react";
import "./App.css";

import ComoFunciona from "./components/ComoFunciona";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Materias from "./components/Materias";
import Modalidades from "./components/Modalidades";
import Navbar from "./components/Navbar";
import Temas from "./components/Temas";
import WhatsappIcon from "./utils/icons/whatsapp.svg";

function App() {
  const [materiaSeleccionada, setMateriaSeleccionada] = useState("");
  const [otraMateria, setOtraMateria] = useState("");
  const [modalidadSeleccionada, setModalidadSeleccionada] = useState("");
  const PRECIOS = {
    grupal: 6000,
    individual: 11500,
  };

  const precio = PRECIOS[modalidadSeleccionada] ?? 0;
  const esOtraMateria = materiaSeleccionada === "otra";

  const formularioCompleto =
    materiaSeleccionada !== "" &&
    modalidadSeleccionada !== "" &&
    (!esOtraMateria || otraMateria.trim() !== "");

  const NUMERO_WHATSAPP = "5493704823137";

  const nombresMaterias = {
    argentina: "Historia Argentina",
    universal: "Historia Universal",
    latinoamericana: "Historia Latinoamericana",
    contemporanea: "Historia Contemporánea",
  };

  const nombreMateria = esOtraMateria
    ? otraMateria || "Otra materia"
    : nombresMaterias[materiaSeleccionada] || materiaSeleccionada;

  const nombreModalidad =
    modalidadSeleccionada === "grupal" ? "Grupal" : "Individual";

  const mensajeWhatsApp = `
¡Hola! Quisiera consultar por una clase.

Materia: ${nombreMateria}
Modalidad: ${nombreModalidad}
Precio: ${
    precio > 0
      ? precio.toLocaleString("es-AR", {
          style: "currency",
          currency: "ARS",
          maximumFractionDigits: 0,
        })
      : "A definir"
  }

¡Muchas gracias!
`;

  const enlaceWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensajeWhatsApp)}`;

  function seleccionarMateria(materia) {
    setMateriaSeleccionada(materia);

    if (materia === "otra") {
      setModalidadSeleccionada("individual");
    }
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section className="formulario-clase">
          <div className="container">
            <div className="formulario-intro">
              <span>TU PLAN DE ESTUDIO</span>

              <h1>Armá tu clase</h1>

              <p>
                Elegí la materia y la modalidad. El precio se actualiza con tu
                selección.
              </p>
            </div>
            <div className="formulario-layout">
              <div className="formulario-opciones">
                <Materias
                  materiaSeleccionada={materiaSeleccionada}
                  onSeleccionar={seleccionarMateria}
                  otraMateria={otraMateria}
                  onOtraMateriaChange={setOtraMateria}
                />

                <Temas materiaSeleccionada={materiaSeleccionada} />

                <Modalidades
                  modalidadSeleccionada={modalidadSeleccionada}
                  onSeleccionar={setModalidadSeleccionada}
                  esOtraMateria={esOtraMateria}
                />
              </div>

              <aside className="resumen-clase">
                <h2>Resumen de tu clase</h2>

                <div className="resumen-datos">
                  <p>
                    <span>Materia</span>
                    <strong>
                      {esOtraMateria
                        ? otraMateria || "Otra materia"
                        : materiaSeleccionada || "Sin seleccionar"}
                    </strong>
                  </p>

                  <p>
                    <span>Modalidad</span>
                    <strong>
                      {modalidadSeleccionada
                        ? modalidadSeleccionada === "grupal"
                          ? "Grupal"
                          : "Individual"
                        : "Sin seleccionar"}
                    </strong>
                  </p>

                  <p>
                    <span>Duración</span>
                    <strong>60 minutos</strong>
                  </p>
                </div>

                <div className="resumen-precio">
                  <span>Precio orientativo</span>

                  <h3>
                    {precio > 0
                      ? precio.toLocaleString("es-AR", {
                          style: "currency",
                          currency: "ARS",
                          maximumFractionDigits: 0,
                        })
                      : "A definir"}
                  </h3>

                  <p>
                    {modalidadSeleccionada === "grupal"
                      ? "Por persona, por clase"
                      : modalidadSeleccionada === "individual"
                        ? "Por clase"
                        : "Seleccioná una modalidad"}
                  </p>
                </div>
                <a
                  href={formularioCompleto ? enlaceWhatsApp : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!formularioCompleto}
                  className={`boton-whatsapp ${
                    formularioCompleto ? "" : "deshabilitado"
                  }`}
                >
                  <img src={WhatsappIcon} alt="" />
                  Consultar por WhatsApp
                </a>
              </aside>
            </div>
          </div>
        </section>

        <ComoFunciona />
      </main>

      <Footer />
    </>
  );
}

export default App;
