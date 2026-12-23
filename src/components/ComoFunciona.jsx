import './ComoFunciona.css';
import libroIcon from '../utils/icons/libro-alt.svg';
import usuarioIcon from '../utils/icons/usuarios.svg';
import whatsappIcon from '../utils/icons/whatsapp.svg';

const pasos = [
  {
    numero: '01',
    icono: libroIcon,
    titulo: 'Elegí tu materia',
    descripcion:
      'Seleccioná la materia que necesitás preparar y conocé los contenidos que podemos trabajar.'
  },
  {
    numero: '02',
    icono: usuarioIcon,
    titulo: 'Elegí tu modalidad',
    descripcion:
      'Decidí si preferís una clase grupal o individual, según tus necesidades.'
  },
  {
    numero: '03',
    icono: whatsappIcon,
    titulo: 'Coordiná tu clase',
    descripcion:
      'Confirmá tu elección por WhatsApp y coordiná el horario y el pago con la profesora.'
  }
];

function ComoFunciona() {
  return (
    <section className="como-funciona" id="como-funciona">
      <div className="container">

        <div className="como-funciona-header">

          <h2>¿Cómo funciona?</h2>

          <p>
            Organizá tus clases en tres simples pasos.
            Elegí lo que necesitás y empezá a prepararte.
          </p>
        </div>

        <div className="row g-4">
          {pasos.map((paso) => (
            <div className="col-md-4" key={paso.numero}>
              <div className="paso-card">

                <span className="paso-numero">
                  {paso.numero}
                </span>

                <div className="paso-icono">
                  <img src={paso.icono} alt="" />
                </div>

                <h3>{paso.titulo}</h3>

                <p>{paso.descripcion}</p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ComoFunciona;
