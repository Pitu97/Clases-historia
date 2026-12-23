import './Modalidades.css';

import grupalIcon from '../utils/icons/usuarios.svg';
import individualIcon from '../utils/icons/usuario.svg';

const modalidades = [
  {
    id: 1,
    icono: grupalIcon,
    nombre: 'Grupal',
    descripcion: 'Aprendé junto a otros estudiantes.'
  },
  {
    id: 2,
    icono: individualIcon,
    nombre: 'Individual',
    descripcion: 'Una clase a tu ritmo, solo para vos.'
  }
];

function Modalidades() {
  return (
    <section className="modalidades-section" id="modalidades">
      <div className="container">

        <div className="modalidades-header">

          <div>
            <h2>Elegí la modalidad</h2>

            <p>
              Las clases son online y duran 60 minutos.
            </p>
          </div>

        </div>

        <div className="modalidades-list">

          {modalidades.map((modalidad) => (
            <div
              className="modalidad-card"
              key={modalidad.id}
            >

              <div className="modalidad-icon">
                <img
                  src={modalidad.icono}
                  alt=""
                />
              </div>

              <div className="modalidad-info">
                <h3>{modalidad.nombre}</h3>

                <p>{modalidad.descripcion}</p>
              </div>

              <div className="modalidad-selector">
                <span></span>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Modalidades;
