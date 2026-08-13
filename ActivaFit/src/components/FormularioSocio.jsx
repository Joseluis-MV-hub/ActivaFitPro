import { useState } from 'react';

function FormularioSocio() {
  // Estados para guardar lo que el usuario escribe en cada campo
  const [dni, setDni] = useState('');
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [telefono, setTelefono] = useState('');

  // Función que se ejecuta al presionar el botón "Guardar"
  const guardarSocio = (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario

    // Creamos el objeto con los datos exactos que espera el backend
    const nuevoSocio = {
      DNI: dni,
      Nombres: nombres,
      Apellidos: apellidos,
      Telefono: telefono
    };

    // Enviamos los datos al servidor con el método POST
    fetch('http://localhost:3001/api/socios', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json' // Le decimos al servidor que enviamos JSON
      },
      body: JSON.stringify(nuevoSocio) // Convertimos el objeto a texto JSON
    })
    .then(respuesta => {
      if(respuesta.ok) {
        alert('¡Socio registrado con éxito!');
        // Limpiamos los campos del formulario
        setDni('');
        setNombres('');
        setApellidos('');
        setTelefono('');
      } else {
        alert('Hubo un error al registrar el socio');
      }
    })
    .catch(error => console.error('Error:', error));
  };

  return (
    <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>Registrar Nuevo Socio</h2>
      
      <form onSubmit={guardarSocio}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block' }}>DNI:</label>
          <input 
            type="text" 
            value={dni} 
            onChange={(e) => setDni(e.target.value)} 
            required 
            style={{ width: '100%', padding: '5px' }}
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block' }}>Nombres:</label>
          <input 
            type="text" 
            value={nombres} 
            onChange={(e) => setNombres(e.target.value)} 
            required 
            style={{ width: '100%', padding: '5px' }}
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block' }}>Apellidos:</label>
          <input 
            type="text" 
            value={apellidos} 
            onChange={(e) => setApellidos(e.target.value)} 
            required 
            style={{ width: '100%', padding: '5px' }}
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block' }}>Teléfono:</label>
          <input 
            type="text" 
            value={telefono} 
            onChange={(e) => setTelefono(e.target.value)} 
            required 
            style={{ width: '100%', padding: '5px' }}
          />
        </div>
        
        <button type="submit" style={{ padding: '10px 15px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Guardar Socio
        </button>
      </form>
    </div>
  );
}

export default FormularioSocio;