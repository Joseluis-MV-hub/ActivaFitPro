// Corrección: componente sin usar; la lista de avisos estaba "hardcodeada" en JSX
// puro sin ningún estilo. Ahora recibe una lista por props para poder reutilizarse
// con datos reales en el futuro, y tiene estilos propios (antes no tenía clases).
function Avisos({ avisos = [] }) {
  return (
    <div className="panel-avisos">
      <h3>Avisos</h3>
      <ul>
        {avisos.map((aviso, index) => (
          <li key={index}>{aviso}</li>
        ))}
      </ul>
    </div>
  );
}

export default Avisos;
