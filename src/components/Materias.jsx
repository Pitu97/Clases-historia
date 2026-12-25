import './Materias.css';

import argentinaIcon from '../utils/icons/historia-argentina.svg';
import universalIcon from '../utils/icons/historia-universal.svg';
import latinoamericanaIcon from '../utils/icons/historia-latinoamericana.svg';
import otraIcon from '../utils/icons/libro-alt.svg';

const materias = [
  {
    id: 'argentina',
    icono: argentinaIcon,
    nombre: 'Historia Argentina',
    descripcion: 'De la colonia al siglo XX'
  },
  {
    id: 'universal',
    icono: universalIcon,
    nombre: 'Historia Universal',
    descripcion: 'De la Antigüedad al mundo moderno'
  },
  {
    id: 'latinoamericana',
    icono: latinoamericanaIcon,
    nombre: 'Historia Latinoamericana',
    descripcion: 'La historia de nuestra región'
  },
  {
    id: 'contemporanea',
    icono: universalIcon,
    nombre: 'Historia Contemporánea',
    descripcion: 'Los siglos XX y XXI'
  },
  {
    id: 'otra',
    icono: otraIcon,
    nombre: 'Otra materia',
    descripcion: 'Ingresá el nombre de la materia'
  }
];

function Materias({
  materiaSeleccionada,
  onSeleccionar,
  otraMateria,
  onOtraMateriaChange
}) {
  return (
    <section className="materias-section" id="materias">

      <div className="materias-header">
        <div className="section-numero">01</div>

        <div>
          <h2>Elegí una materia</h2>
          <p>Seleccioná la materia que querés preparar.</p>
        </div>
      </div>

      <div className="materias-lista">

        {materias.map((materia) => {
          const seleccionada = materiaSeleccionada === materia.id;

          return (
            <button
              type="button"
              key={materia.id}
              className={`materia-card ${seleccionada ? 'seleccionada' : ''}`}
              onClick={() => onSeleccionar(materia.id)}
              aria-pressed={seleccionada}
            >
              <div className="materia-icon">
                <img src={materia.icono} alt="" />
              </div>

              <div className="materia-info">
                <h3>{materia.nombre}</h3>
                <p>{materia.descripcion}</p>
              </div>

              <div className="materia-selector">
                {seleccionada && '✓'}
              </div>
            </button>
          );
        })}

      </div>

      {materiaSeleccionada === 'otra' && (
        <div className="otra-materia-input">
          <label htmlFor="nombreOtraMateria">
            ¿Qué materia querés preparar?
          </label>

          <input
            type="text"
            id="nombreOtraMateria"
            placeholder="Ej. Geografía, Filosofía..."
            value={otraMateria}
            onChange={(e) => onOtraMateriaChange(e.target.value)}
          />
        </div>
      )}

    </section>
  );
}

export default Materias;
