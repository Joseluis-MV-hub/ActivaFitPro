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

function Clases() {
    const [clases, setClases] = useState([
        { id: "C01", nombre: "Spinning", entrenador: "Carlos Fitness", horario: "L-M-V 19:00", cupo: 20 },
        { id: "C02", nombre: "Yoga", entrenador: "Ana Paz", horario: "M-J 08:00", cupo: 15 },
        { id: "C03", nombre: "Crossfit", entrenador: "Luis Roca", horario: "L-M-V 20:00", cupo: 25 }
    ]);

    const [nuevaClase, setNuevaClase] = useState({
        nombre: "",
        entrenador: "",
        horario: "",
        cupo: ""
    });

    const [busqueda, setBusqueda] = useState("");
    const [editandoId, setEditandoId] = useState(null);

    const editarClase = (clase) => {
        setEditandoId(clase.id);
        setNuevaClase({
            nombre: clase.nombre,
            entrenador: clase.entrenador,
            horario: clase.horario,
            cupo: clase.cupo
        });
    };

    const cancelarEdicion = () => {
        setEditandoId(null);
        setNuevaClase({ nombre: "", entrenador: "", horario: "", cupo: "" });
    };

    const guardarClase = () => {
        if (nuevaClase.nombre === "" || nuevaClase.entrenador === "" || nuevaClase.horario === "" || nuevaClase.cupo === "") {
            alert("Por favor, completa todos los campos de la clase.");
            return;
        }

        if (editandoId) {
            const listaActualizada = clases.map((clase) => 
                clase.id === editandoId ? { ...clase, ...nuevaClase } : clase
            );
            setClases(listaActualizada);
            setEditandoId(null);
        } else {
            const claseFinal = {
                id: `C0${clases.length + 1}`,
                nombre: nuevaClase.nombre,
                entrenador: nuevaClase.entrenador,
                horario: nuevaClase.horario,
                cupo: parseInt(nuevaClase.cupo)
            };
            setClases([...clases, claseFinal]);
        }

        setNuevaClase({
            nombre: "",
            entrenador: "",
            horario: "",
            cupo: ""
        });
    };

    const eliminarClase = (id) => {
        const confirmar = window.confirm("¿Estás seguro de que deseas eliminar esta clase?");
        if (confirmar) {
            const nuevaLista = clases.filter((clase) => clase.id !== id);
            setClases(nuevaLista);
        }
    };

    const clasesFiltradas = clases.filter((clase) =>
        clase.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
        clase.entrenador.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <div className="layout-general"> 
            <Navbar titulo="Gestión de Clases" />
            <div className="contenido">
                <h2>Gestión de Clases</h2>

                <div className="formulario">
                    <h3>{editandoId ? "Editar Clase" : "Programar Nueva Clase"}</h3>
                    <div className="grid">
                        <input 
                            type="text" 
                            placeholder="Nombre de la Clase (Ej. Zumba)"
                            value={nuevaClase.nombre}
                            onChange={(e) => setNuevaClase({ ...nuevaClase, nombre: e.target.value })}
                        />
                        
                        <input 
                            type="text" 
                            placeholder="Entrenador / Instructor"
                            value={nuevaClase.entrenador}
                            onChange={(e) => setNuevaClase({ ...nuevaClase, entrenador: e.target.value })}
                        />
                        
                        <input 
                            type="text" 
                            placeholder="Horario (Ej. L-M-V 18:00)"
                            value={nuevaClase.horario}
                            onChange={(e) => setNuevaClase({ ...nuevaClase, horario: e.target.value })}
                        />

                        <input 
                            type="number" 
                            placeholder="Cupo Máximo (Ej. 20)"
                            value={nuevaClase.cupo}
                            onChange={(e) => setNuevaClase({ ...nuevaClase, cupo: e.target.value })}
                        />
                    </div>
                    
                    <div className="acciones-formulario">
                        <button className="guardar" onClick={guardarClase}>
                            {editandoId ? <FaSave /> : <FaPlus />} 
                            {editandoId ? " Actualizar Clase" : " Guardar Clase"}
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
                            placeholder="Buscar por clase o entrenador..." 
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                    </div>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Clase</th>
                            <th>Entrenador</th>
                            <th>Horario</th>
                            <th>Cupo</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clasesFiltradas.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="texto-centrado">No se encontraron clases.</td>
                            </tr>
                        ) : (
                            clasesFiltradas.map((clase) => (
                                <tr key={clase.id}>
                                    <td>{clase.id}</td>
                                    <td className="texto-negrita">{clase.nombre}</td>
                                    <td>{clase.entrenador}</td>
                                    <td>{clase.horario}</td>
                                    <td>{clase.cupo} personas</td>
                                    <td className="acciones">
                                        <button className="editar" onClick={() => editarClase(clase)}>
                                            <FaEdit />
                                        </button>
                                        <button className="eliminar" onClick={() => eliminarClase(clase.id)}>
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Clases;