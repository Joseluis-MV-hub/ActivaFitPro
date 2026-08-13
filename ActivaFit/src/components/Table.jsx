import { useNavigate } from "react-router-dom";

// Corrección: componente sin usar y con datos fijos; el botón "Ver más" no hacía
// nada. Ahora recibe las clases por props y el botón navega a la sección de Clases.
function Table({ clases = [] }) {
  const navigate = useNavigate();

  return (
    <div className="panel-tabla-clases">
      <h3>Clases de Hoy</h3>

      <table>
        <thead>
          <tr>
            <th>Hora</th>
            <th>Clase</th>
            <th>Instructor</th>
          </tr>
        </thead>

        <tbody>
          {clases.map((clase) => (
            <tr key={clase.hora + clase.nombre}>
              <td>{clase.hora}</td>
              <td>{clase.nombre}</td>
              <td>{clase.instructor}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Corrección: antes era un botón decorativo sin onClick */}
      <button className="boton-ver-mas" onClick={() => navigate("/clases")}>
        Ver más
      </button>
    </div>
  );
}

export default Table;
