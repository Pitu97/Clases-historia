import './Temas.css';
import libroAlt from '../utils/icons/libro-alt.svg';

const temasPorMateria = {
  argentina: [
    'Pueblos originarios y período colonial',
    'Revolución de Mayo y guerras de Independencia',
    'Declaración de la Independencia',
    'Guerras civiles y organización nacional',
    'Modelo agroexportador e inmigración',
    'Primeros gobiernos radicales',
    'Peronismo y transformaciones sociales',
    'Dictaduras militares y retorno a la democracia'
  ],

  universal: [
    'Primeras civilizaciones y Edad Antigua',
    'Grecia y Roma',
    'Edad Media y feudalismo',
    'Renacimiento y Humanismo',
    'Expansión europea y conquista de América',
    'Revolución Francesa',
    'Revolución Industrial',
    'Primera y Segunda Guerra Mundial',
    'Guerra Fría y mundo contemporáneo'
  ],

  latinoamericana: [
    'Pueblos originarios de América',
    'Conquista y colonización de América',
    'Procesos de Independencia latinoamericanos',
    'Formación de los Estados nacionales',
    'Modelos económicos latinoamericanos',
    'Revoluciones latinoamericanas',
    'Dictaduras militares en América Latina',
    'Democracia y desafíos contemporáneos'
  ],

  contemporanea: [
    'Imperialismo y colonialismo',
    'Primera Guerra Mundial',
    'Revolución Rusa',
    'Crisis de 1929',
    'Nazismo y fascismo',
    'Segunda Guerra Mundial',
    'Guerra Fría',
    'Descolonización',
    'Globalización y mundo actual'
  ]
};

function Temas({ materiaSeleccionada }) {
  if (!materiaSeleccionada) return null;

  const temas = temasPorMateria[materiaSeleccionada];

  return (
    <section className="temas-section">
      <div className="temas-contenedor">
        <div className="temas-header">
          <img src={libroAlt} alt="" />

          <h3>Temas que podemos trabajar</h3>
        </div>

        {temas ? (
          <div className="temas-lista">
            {temas.map((tema, index) => (
              <div className="tema-item" key={index}>
                <span className="tema-punto"></span>
                <p>{tema}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="temas-otra-materia">
            Los contenidos se definirán según tus necesidades.
          </p>
        )}
      </div>
    </section>
  );
}

export default Temas;