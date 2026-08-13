import { useState, useEffect } from 'react';
import Navbar from "../components/Navbar";
import "../styles/admin.css";

import {
  FaEdit,
  FaTrash,
  FaUserPlus,
  FaSearch,
  FaSave
} from "react-icons/fa";

function Socios() {
  // 1. ESTADO DE LA LISTA DE SOCIOS (Ahora inicia vacío y se llena con MySQL)
  const [socios, setSocios] = useState([]);

  // 2. ESTADO DEL FORMULARIO (Adaptado a las columnas reales de tu DB)
  const [nuevoSocio, setNuevoSocio] = useState({
    DNI: "",
    Nombres: "",
    Apellidos: "",
    Telefono: ""
  });

  // 3. ESTADOS PARA BUSCADOR Y EDICIÓN
  const [busqueda, setBusqueda] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  // --- NUEVO: FUNCIÓN PARA CARGAR LOS DATOS DESDE EL BACKEND ---
  const cargarSocios = () => {
    fetch('http://localhost:3001/api/socios')
      .then(res => res.json())
      .then(datos => setSocios(datos))
      .catch(error => console.error("Error cargando socios:", error));
  };

  // Cargar datos al abrir la pantalla
  useEffect(() => {
    cargarSocios();
  }, []);

  // 4. FUNCIÓN PARA CARGAR DATOS AL FORMULARIO (Preparar Edición)
  const editarSocio = (socio) => {
    setEditandoId(socio.ID_Socio); // Usamos el ID real de MySQL
    setNuevoSocio({
      DNI: socio.DNI,
      Nombres: socio.Nombres,
      Apellidos: socio.Apellidos,
      Telefono: socio.Telefono
    });
  };

  // 5. FUNCIÓN PARA CANCELAR EDICIÓN
  const cancelarEdicion = () => {
    setEditandoId(null);
    setNuevoSocio({ DNI: "", Nombres: "", Apellidos: "", Telefono: "" });
  };

  // 6. FUNCIÓN PARA GUARDAR O ACTUALIZAR SOCIO EN MYSQL
  const guardarSocio = () => {
    if (!nuevoSocio.DNI || !nuevoSocio.Nombres || !nuevoSocio.Apellidos || !nuevoSocio.Telefono) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    if (editandoId) {
      // ACTUALIZAR (PUT)
      fetch(`http://localhost:3001/api/socios/${editandoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoSocio)
      })
      .then(() => {
        alert("Socio actualizado");
        setEditandoId(null);
        cargarSocios(); // Recargamos la tabla
      });
    } else {
      // CREAR NUEVO (POST)
      fetch('http://localhost:3001/api/socios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoSocio)
      })
      .then(() => {
        alert("Socio registrado");
        cargarSocios(); // Recargamos la tabla
      });
    }

    // Limpiamos el formulario
    setNuevoSocio({ DNI: "", Nombres: "", Apellidos: "", Telefono: "" });
  };

  // 7. FUNCIÓN PARA ELIMINAR SOCIO EN MYSQL
  const eliminarSocio = (id) => {
    const confirmar = window.confirm("¿Estás seguro de que deseas eliminar a este socio?");
    if (confirmar) {
      fetch(`http://localhost:3001/api/socios/${id}`, {
        method: 'DELETE'
      })
      .then(() => {
        alert("Socio eliminado");
        cargarSocios(); // Recargamos la tabla
      });
    }
  };

  // 8. LÓGICA PARA FILTRAR SOCIOS (Buscador)
  const sociosFiltrados = socios.filter((socio) => {
    const termino = busqueda.toLowerCase();
    return (
      (socio.Nombres && socio.Nombres.toLowerCase().includes(termino)) ||
      (socio.Apellidos && socio.Apellidos.toLowerCase().includes(termino)) ||
      (socio.DNI && socio.DNI.includes(busqueda))
    );
  });

  return (
    <div className="layout-general">
      <Navbar titulo="Gestión de Socios" />
      <div className="contenido">
        <h2>Gestión de Socios</h2>

        {/* FORMULARIO */}
        <div className="formulario">
          <h3>{editandoId ? "Editar Socio" : "Registrar Nuevo Socio"}</h3>
          <div className="grid">
            <input 
              type="text" 
              placeholder="DNI"
              value={nuevoSocio.DNI}
              onChange={(e) => setNuevoSocio({ ...nuevoSocio, DNI: e.target.value })}
            />
            <input 
              type="text" 
              placeholder="Nombres"
              value={nuevoSocio.Nombres}
              onChange={(e) => setNuevoSocio({ ...nuevoSocio, Nombres: e.target.value })}
            />
            <input 
              type="text" 
              placeholder="Apellidos"
              value={nuevoSocio.Apellidos}
              onChange={(e) => setNuevoSocio({ ...nuevoSocio, Apellidos: e.target.value })}
            />
            <input 
              type="text" 
              placeholder="Teléfono"
              value={nuevoSocio.Telefono}
              onChange={(e) => setNuevoSocio({ ...nuevoSocio, Telefono: e.target.value })}
            />
          </div>
          
          {/* Botones del formulario */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button className="guardar" onClick={guardarSocio}>
              {editandoId ? <FaSave /> : <FaUserPlus />} 
              {editandoId ? " Actualizar Socio" : " Guardar Socio"}
            </button>
            
            {editandoId && (
              <button className="eliminar" onClick={cancelarEdicion}>
                Cancelar
              </button>
            )}
          </div>
        </div>

        {/* BUSCADOR */}
        <div className="busqueda">
          <div className="buscador">
            <FaSearch className="icono-buscar"/>
            <input 
              type="text" 
              placeholder="Buscar por nombre, apellido o DNI..." 
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
        </div>

        {/* TABLA */}
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>DNI</th>
              <th>Nombres</th>
              <th>Apellidos</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {sociosFiltrados.map((socio) => (
              <tr key={socio.ID_Socio}>
                <td>{socio.ID_Socio}</td>
                <td>{socio.DNI}</td>
                <td>
                  <span style={{ fontWeight: '600', color: '#fff' }}>
                    {socio.Nombres}
                  </span>
                </td>
                <td>{socio.Apellidos}</td>
                <td>{socio.Telefono}</td>
                <td className="acciones">
                  <button className="editar" onClick={() => editarSocio(socio)}>
                    <FaEdit />
                  </button>
                  <button className="eliminar" onClick={() => eliminarSocio(socio.ID_Socio)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Socios;