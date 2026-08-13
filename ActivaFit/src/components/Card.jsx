// Corrección: el componente existía pero no se usaba en ningún lado (Dashboard.jsx
// repetía la misma estructura JSX a mano 3 veces). Ahora es reutilizable y recibe
// un color de acento como prop en vez de tener el color fijo.
function Card({ titulo, valor, icono, color = "rojo" }) {
  return (
    <div className={`tarjeta-resumen ${color}`}>
      {icono}
      <div>
        <h3>{valor}</h3>
        <p>{titulo}</p>
      </div>
    </div>
  );
}

export default Card;
