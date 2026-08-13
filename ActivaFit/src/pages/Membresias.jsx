import { useState } from 'react';
// ❌ ELIMINADO: import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/admin.css";

import {
    FaEdit,
    FaTrash,
    FaPlus,
    FaSearch,
    FaSave
} from "react-icons/fa";

function Membresias() {
    const [membresias, setMembresias] = useState([
        { id: "M01", nombre: "Básica", precio: "80.00", duracion: "1 Mes", estado: "Activo" },
        { id: "M02", nombre: "Premium", precio: "200.00", duracion: "3 Meses", estado: "Activo" },
        { id: "M03", nombre: "VIP Anual", precio: "700.00", duracion: "12 Meses", estado: "Activo" }
    ]);

    const [nuevaMembresia, setNuevaMembresia] = useState({
        nombre: "",
        precio: "",
        duracion: "",
        estado: "Activo"
    });

    const [busqueda, setBusqueda] = useState("");
    const [editandoId, setEditandoId] = useState(null);

    // Catálogo de planes predefinidos con sus datos automáticos
    const catalogoPlanes = {
        "Básica": { duracion: "1 Mes", precio: "80.00" },
        "Premium": { duracion: "3 Meses", precio: "200.00" },
        "VIP Anual": { duracion: "12 Meses", precio: "700.00" },
        "Pase Diario": { duracion: "1 Día", precio: "15.00" }
    };

    const editarMembresia = (membresia) => {
        setEditandoId(membresia.id);
        setNuevaMembresia({
            nombre: membresia.nombre,
            precio: membresia.precio,
            duracion: membresia.duracion,
            estado: membresia.estado
        });
    };

    const cancelarEdicion = () => {
        setEditandoId(null);
        setNuevaMembresia({ nombre: "", precio: "", duracion: "", estado: "Activo" });
    };

    const guardarMembresia = () => {
        if (nuevaMembresia.nombre === "" || nuevaMembresia.precio === "" || nuevaMembresia.duracion === "") {
            alert("Por favor, completa todos los campos principales.");
            return;
        }

        if (editandoId) {
            const listaActualizada = membresias.map((membresia) => 
                membresia.id === editandoId ? { ...membresia, ...nuevaMembresia } : membresia
            );
            setMembresias(listaActualizada);
            setEditandoId(null);
        } else {
            const membresiaFinal = {
                id: `M0${membresias.length + 1}`,
                nombre: nuevaMembresia.nombre,
                precio: nuevaMembresia.precio,
                duracion: nuevaMembresia.duracion,
                estado: nuevaMembresia.estado
            };
            setMembresias([...membresias, membresiaFinal]);
        }

        setNuevaMembresia({
            nombre: "",
            precio: "",
            duracion: "",
            estado: "Activo"
        });
    };

    const eliminarMembresia = (id) => {
        const confirmar = window.confirm("¿Estás seguro de que deseas eliminar este plan de membresía?");
        if (confirmar) {
            const nuevaLista = membresias.filter((membresia) => membresia.id !== id);
            setMembresias(nuevaLista);
        }
    };

    const membresiasFiltradas = membresias.filter((membresia) =>
        membresia.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
        membresia.id.includes(busqueda)
    );

    return (
        <div className="layout-general">
            <Navbar titulo="Gestión de Membresías" />
            <div className="contenido">
                <h2>Gestión de Membresías</h2>

                <div className="formulario">
                    <h3>{editandoId ? "Editar Membresía" : "Crear Nuevo Plan"}</h3>
                    <div className="grid">
                        {/* Selector de Nombre del Plan */}
                        <select 
                            value={nuevaMembresia.nombre}
                            onChange={(e) => {
                                const nombreSeleccionado = e.target.value;
                                const datosPlan = catalogoPlanes[nombreSeleccionado];
                                
                                setNuevaMembresia({
                                    ...nuevaMembresia,
                                    nombre: nombreSeleccionado,
                                    duracion: datosPlan ? datosPlan.duracion : "",
                                    precio: datosPlan ? datosPlan.precio : ""
                                });
                            }}
                        >
                            <option value="">Seleccione el Plan</option>
                            <option value="Básica">Básica</option>
                            <option value="Premium">Premium</option>
                            <option value="VIP Anual">VIP Anual</option>
                            <option value="Pase Diario">Pase Diario</option>
                        </select>
                        
                        {/* Input de Precio automático (solo lectura) */}
                        <input 
                            type="text" 
                            placeholder="Precio (S/.)"
                            value={nuevaMembresia.precio ? `S/. ${nuevaMembresia.precio}` : ""}
                            readOnly
                            style={{ backgroundColor: "rgba(255, 255, 255, 0.05)", cursor: "not-allowed" }}
                        />
                        
                        {/* Input de Duración automático (solo lectura) */}
                        <input 
                            type="text" 
                            placeholder="Duración"
                            value={nuevaMembresia.duracion}
                            readOnly
                            style={{ backgroundColor: "rgba(255, 255, 255, 0.05)", cursor: "not-allowed" }}
                        />

                        <select 
                            value={nuevaMembresia.estado}
                            onChange={(e) => setNuevaMembresia({ ...nuevaMembresia, estado: e.target.value })}
                        >
                            <option value="Activo">Activo</option>
                            <option value="Inactivo">Inactivo</option>
                        </select>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                        {/* Botón de guardar con su clase original intacta */}
                        <button className="guardar" onClick={guardarMembresia}>
                            {editandoId ? <FaSave /> : <FaPlus />} 
                            {editandoId ? " Actualizar Plan" : " Guardar Plan"}
                        </button>
                        
                        {editandoId && (
                            <button className="eliminar" onClick={cancelarEdicion}>
                                Cancelar
                            </button>
                        )}
                    </div>
                </div>

                <div className="busqueda">
                    <div className="buscador">
                        <FaSearch className="icono-buscar"/>
                        <input 
                            type="text" 
                            placeholder="Buscar membresía..." 
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                    </div>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Plan</th>
                            <th>Precio (S/.)</th>
                            <th>Duración</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {membresiasFiltradas.map((membresia) => (
                            <tr key={membresia.id}>
                                <td>{membresia.id}</td>
                                <td>
                                    <span style={{ fontWeight: '600', color: '#fff' }}>
                                        {membresia.nombre}
                                    </span>
                                </td>
                                <td>S/. {membresia.precio}</td>
                                <td>{membresia.duracion}</td>
                                <td>
                                    <span style={{ 
                                        color: membresia.estado === 'Activo' ? '#4ade80' : '#f87171',
                                        fontWeight: '500' 
                                    }}>
                                        {membresia.estado}
                                    </span>
                                </td>
                                <td className="acciones">
                                    <button className="editar" onClick={() => editarMembresia(membresia)}>
                                        <FaEdit />
                                    </button>
                                    <button className="eliminar" onClick={() => eliminarMembresia(membresia.id)}>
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

export default Membresias;