import { useState } from 'react';
import './App.css';

import ComoFunciona from './components/ComoFunciona';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Materias from './components/Materias';
import Modalidades from './components/Modalidades';
import Navbar from './components/Navbar';

function App() {
  const [materiaSeleccionada, setMateriaSeleccionada] = useState('');
  const [otraMateria, setOtraMateria] = useState('');
  const [modalidadSeleccionada, setModalidadSeleccionada] = useState('');

  const esOtraMateria = materiaSeleccionada === 'otra';

  function seleccionarMateria(materia) {
    setMateriaSeleccionada(materia);

    if (materia === 'otra') {
      setModalidadSeleccionada('individual');
    }
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section className="formulario-clase">
          <div className="container">
            <div className="formulario-layout">

              <div className="formulario-opciones">
                <Materias
                  materiaSeleccionada={materiaSeleccionada}
                  onSeleccionar={seleccionarMateria}
                  otraMateria={otraMateria}
                  onOtraMateriaChange={setOtraMateria}
                />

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
                        ? otraMateria || 'Otra materia'
                        : materiaSeleccionada || 'Sin seleccionar'}
                    </strong>
                  </p>

                  <p>
                    <span>Modalidad</span>
                    <strong>
                      {modalidadSeleccionada
                        ? modalidadSeleccionada === 'grupal'
                          ? 'Grupal'
                          : 'Individual'
                        : 'Sin seleccionar'}
                    </strong>
                  </p>

                  <p>
                    <span>Duración</span>
                    <strong>60 minutos</strong>
                  </p>
                </div>

                <div className="resumen-precio">
                  <span>Precio orientativo</span>
                  <h3>A definir</h3>
                  <p>Por persona, por clase</p>
                </div>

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
