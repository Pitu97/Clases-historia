import './Materias.css';

import argentinaIcon from '../utils/icons/historia-argentina.svg';
import universalIcon from '../utils/icons/historia-universal.svg';
import latinoamericanaIcon from '../utils/icons/historia-latinoamericana.svg';

const materias = [
  {
    id: 1,
    icono: argentinaIcon,
    nombre: 'Historia Argentina',
    descripcion: 'De la colonia al siglo XX'
  },
  {
    id: 2,
    icono: universalIcon,
    nombre: 'Historia Universal',
    descripcion: 'De la Antigüedad al mundo moderno'
  },
  {
    id: 3,
    icono: latinoamericanaIcon,
    nombre: 'Historia Latinoamericana',
    descripcion: 'La historia de nuestra región'
  },
  {
    id: 4,
    icono: latinoamericanaIcon,
    nombre: 'Otra Materia',
    descripcion: 'Describi el nombre de la materia que queres preparar (Solo modalidad individual)'
  }
];

function Materias() {
  return (
    <section className="materias-section" id="materias">
      <div className="container">

        <div className="materias-header">
          <span className="section-tag">
            TU PLAN DE ESTUDIO
          </span>

          <h2>Elegí una materia</h2>

          <p>
            Explorá las materias disponibles y elegí
            cuál querés preparar.
          </p>
        </div>

        <div className="row g-4">

          {materias.map((materia) => (
            <div className="col-12" key={materia.id}>

              <div className="materia-card">

                <div className="materia-icon">
                  <img
                    src={materia.icono}
                    alt=""
                  />
                </div>

                <div className="materia-info">
                  <h3>{materia.nombre}</h3>
                  <p>{materia.descripcion}</p>
                </div>

                <div className="materia-selector">
                  <span></span>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Materias;
