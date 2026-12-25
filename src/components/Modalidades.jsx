import './Modalidades.css';

import grupalIcon from '../utils/icons/usuarios.svg';
import individualIcon from '../utils/icons/usuario.svg';

const modalidades = [
  {
    id: 'grupal',
    icono: grupalIcon,
    nombre: 'Grupal',
    descripcion: 'Aprendé junto a otros estudiantes.'
  },
  {
    id: 'individual',
    icono: individualIcon,
    nombre: 'Individual',
    descripcion: 'Una clase a tu ritmo, solo para vos.'
  }
];

function Modalidades({
  modalidadSeleccionada,
  onSeleccionar,
  esOtraMateria
}) {
  return (
    <section className="modalidades-section" id="modalidades">

      <div className="modalidades-header">
        <div className="section-numero">02</div>

        <div>
          <h2>Elegí la modalidad</h2>
          <p>Las clases son online y duran 60 minutos.</p>
        </div>
      </div>

      <div className="modalidades-list">

        {modalidades.map((modalidad) => {
          const deshabilitada =
            esOtraMateria && modalidad.id === 'grupal';

          const seleccionada =
            modalidadSeleccionada === modalidad.id;

          return (
            <button
              type="button"
              key={modalidad.id}
              className={`modalidad-card
                ${seleccionada ? 'seleccionada' : ''}
                ${deshabilitada ? 'deshabilitada' : ''}`}
              onClick={() => onSeleccionar(modalidad.id)}
              disabled={deshabilitada}
              aria-pressed={seleccionada}
            >
              <div className="modalidad-icon">
                <img src={modalidad.icono} alt="" />
              </div>

              <div className="modalidad-info">
                <h3>{modalidad.nombre}</h3>
                <p>{modalidad.descripcion}</p>
              </div>

              <div className="modalidad-selector">
                {seleccionada && '✓'}
              </div>
            </button>
          );
        })}

      </div>

      {esOtraMateria && (
        <p className="modalidad-aviso">
          Las clases de otras materias se realizan únicamente
          en modalidad individual.
        </p>
      )}

    </section>
  );
}

export default Modalidades;
