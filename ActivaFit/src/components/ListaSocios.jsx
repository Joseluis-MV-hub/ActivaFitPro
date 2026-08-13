import { useState, useEffect } from 'react';

function ListaSocios() {
  const [socios, setSocios] = useState([]);

  useEffect(() => {
    // Hacemos la petición a la API de tu backend
    fetch('http://localhost:3001/api/socios')
      .then(respuesta => respuesta.json())
      .then(datos => {
        setSocios(datos);
      })
      .catch(error => console.error("Error al cargar los socios:", error));
  }, []);

  return (
    <div className="contenedor-socios" style={{ padding: '20px' }}>
      <h2>Directorio de Socios</h2>
      
      {socios.length === 0 ? (
        <p>No hay socios registrados o cargando...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f4f4f4' }}>
              <th>ID</th>
              <th>DNI</th>
              <th>Nombres</th>
              <th>Apellidos</th>
              <th>Teléfono</th>
            </tr>
          </thead>
          <tbody>
            {socios.map((socio) => (
              <tr key={socio.ID_Socio}>
                <td>{socio.ID_Socio}</td>
                <td>{socio.DNI}</td>
                <td>{socio.Nombres}</td>
                <td>{socio.Apellidos}</td>
                <td>{socio.Telefono}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ListaSocios;