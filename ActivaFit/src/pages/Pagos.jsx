import { useState } from 'react';
import Navbar from "../components/Navbar";
import "../styles/admin.css";

import { 
    FaSearch, 
    FaEdit, 
    FaTrash, 
    FaSave, 
    FaCashRegister 
} from "react-icons/fa";

function Pagos() {
    const [tabActivo, setTabActivo] = useState("nuevo");

    const sociosRegistrados = [
        { id: "S01", nombre: "Juan Perez" },
        { id: "S02", nombre: "Maria Lopez" },
        { id: "S03", nombre: "Carlos Ramirez" },
        { id: "S04", nombre: "Ana Torres" }
    ];

    const membresiasDisponibles = [
        { id: "M01", nombre: "Básica", precio: "80.00" },
        { id: "M02", nombre: "Premium", precio: "200.00" },
        { id: "M03", nombre: "VIP Anual", precio: "700.00" },
        { id: "M04", nombre: "Pase Diario", precio: "15.00" }
    ];

    const pagosPendientes = [
        { id: "P01", nombre: "Juan Perez", fechaVence: "18/07/2026", monto: "80.00" },
        { id: "P02", nombre: "Maria Lopez", fechaVence: "02/07/2026", monto: "80.00" },
        { id: "P03", nombre: "Ana Torres", fechaVence: "20/07/2026", monto: "200.00" },
        { id: "P04", nombre: "Carlos Ramirez", fechaVence: "30/07/2026", monto: "700.00" }
    ];

    // 1. ESTADO DE LA LISTA OFICIAL DE PAGOS
    const [pagos, setPagos] = useState([
        { id: "REC-001", socio: "Juan Perez", membresia: "Premium", metodo: "Yape", monto: "100.00", fecha: "15/07/2026" },
        { id: "REC-002", socio: "Maria Lopez", membresia: "Básica", metodo: "Efectivo", monto: "50.00", fecha: "16/07/2026" }
    ]);

    // 2. ESTADO DEL FORMULARIO
    const [nuevoPago, setNuevoPago] = useState({
        socioId: "",
        membresiaId: "",
        monto: "",
        metodoPago: "Efectivo"
    });

    // 3. ESTADOS PARA BUSCADOR Y EDICIÓN
    const [busqueda, setBusqueda] = useState("");
    const [editandoId, setEditandoId] = useState(null);

    const manejarCambioMembresia = (e) => {
        const idSeleccionado = e.target.value;
        const membresiaEncontrada = membresiasDisponibles.find(m => m.id === idSeleccionado);
        setNuevoPago({
            ...nuevoPago,
            membresiaId: idSeleccionado,
            monto: membresiaEncontrada ? membresiaEncontrada.precio : ""
        });
    };

    // 4. FUNCIÓN PARA CARGAR DATOS AL FORMULARIO (Preparar Edición)
    const editarPago = (pago) => {
        setEditandoId(pago.id);
        
        // Encontrar el ID del socio y membresía basados en los nombres actuales del registro
        const socioEncontrado = sociosRegistrados.find(s => s.nombre === pago.socio);
        const membresiaEncontrada = membresiasDisponibles.find(m => m.nombre === pago.membresia);

        setNuevoPago({
            socioId: socioEncontrado ? socioEncontrado.id : "",
            membresiaId: membresiaEncontrada ? membresiaEncontrada.id : "",
            monto: pago.monto,
            metodoPago: pago.metodo
        });
        
        // Cambiar automáticamente a la pestaña de registro para editar
        setTabActivo("nuevo");
    };

    // 5. FUNCIÓN PARA CANCELAR EDICIÓN
    const cancelarEdicion = () => {
        setEditandoId(null);
        setNuevoPago({ socioId: "", membresiaId: "", monto: "", metodoPago: "Efectivo" });
    };

    // 6. FUNCIÓN PARA GUARDAR O ACTUALIZAR PAGO
    const guardarPago = () => {
        if (!nuevoPago.socioId || !nuevoPago.membresiaId || !nuevoPago.monto) {
            alert("Por favor, completa los campos principales.");
            return;
        }

        const socioSeleccionado = sociosRegistrados.find(s => s.id === nuevoPago.socioId).nombre;
        const membresiaSeleccionada = membresiasDisponibles.find(m => m.id === nuevoPago.membresiaId).nombre;

        if (editandoId) {
            const listaActualizada = pagos.map((pago) => 
                pago.id === editandoId ? {
                    ...pago,
                    socio: socioSeleccionado,
                    membresia: membresiaSeleccionada,
                    monto: nuevoPago.monto,
                    metodo: nuevoPago.metodoPago
                } : pago
            );
            setPagos(listaActualizada);
            setEditandoId(null);
            alert("Pago actualizado con éxito");
        } else {
            const pagoFinal = {
                id: `REC-00${pagos.length + 1}`,
                socio: socioSeleccionado,
                membresia: membresiaSeleccionada,
                monto: nuevoPago.monto,
                metodo: nuevoPago.metodoPago,
                fecha: new Date().toLocaleDateString()
            };
            setPagos([pagoFinal, ...pagos]);
            alert("Pago registrado con éxito");
        }

        setNuevoPago({ socioId: "", membresiaId: "", monto: "", metodoPago: "Efectivo" });
    };

    // 7. FUNCIÓN PARA ELIMINAR PAGO
    const eliminarPago = (id) => {
        const confirmar = window.confirm("¿Estás seguro de que deseas eliminar este registro de pago?");
        if (confirmar) {
            const nuevaLista = pagos.filter((pago) => pago.id !== id);
            setPagos(nuevaLista);
        }
    };

    const pagosFiltrados = pagos.filter((pago) =>
        pago.socio.toLowerCase().includes(busqueda.toLowerCase()) ||
        pago.id.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (
        <div className="layout-general">
            <Navbar titulo="Pagos" />

            <div className="contenido">
                <h2>Pagos</h2>

                <div className="pagos-tabs">
                    <button
                        className={`pagos-tab ${tabActivo === "nuevo" ? "activo" : ""}`}
                        onClick={() => { setTabActivo("nuevo"); if(editandoId) cancelarEdicion(); }}>
                        {editandoId ? "Editando Pago" : "Nuevo Pago"}
                    </button>
                    <button
                        className={`pagos-tab ${tabActivo === "historial" ? "activo" : ""}`}
                        onClick={() => setTabActivo("historial")}>
                        Historial de Pagos
                    </button>
                </div>

                {tabActivo === "nuevo" && (
                    <div className="pagos-grid">

                        <div className="pagos-panel">
                            <h3>{editandoId ? `Editar Recibo: ${editandoId}` : "Nuevo Pago"}</h3>

                            <div className="pagos-campo">
                                <label>Socio</label>
                                <select
                                    value={nuevoPago.socioId}
                                    onChange={(e) => setNuevoPago({ ...nuevoPago, socioId: e.target.value })}
                                >
                                    <option value="">Seleccionar Socio</option>
                                    {sociosRegistrados.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                                </select>
                            </div>

                            <div className="pagos-campo">
                                <label>Membresía</label>
                                <select
                                    value={nuevoPago.membresiaId}
                                    onChange={manejarCambioMembresia}
                                >
                                    <option value="">Seleccionar membresía</option>
                                    {membresiasDisponibles.map(m => <option key={m.id} value={m.id}>{m.nombre}</option>)}
                                </select>
                            </div>

                            <div className="pagos-campo">
                                <label>Monto</label>
                                <input
                                    type="text"
                                    placeholder="S/.00.00"
                                    value={nuevoPago.monto ? `S/.${nuevoPago.monto}` : ""}
                                    readOnly
                                />
                            </div>

                            <div className="pagos-campo">
                                <label>Método de Pago</label>
                                <select
                                    value={nuevoPago.metodoPago}
                                    onChange={(e) => setNuevoPago({ ...nuevoPago, metodoPago: e.target.value })}
                                >
                                    <option value="Efectivo">Efectivo</option>
                                    <option value="Yape">Yape</option>
                                    <option value="Plin">Plin</option>
                                    <option value="Tarjeta">Tarjeta</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                <button className="pagos-boton-registrar" onClick={guardarPago} style={{ flex: 1 }}>
                                    {editandoId ? <FaSave /> : <FaCashRegister />} 
                                    {editandoId ? " Actualizar Pago" : " Registrar Pago"}
                                </button>
                                
                                {editandoId && (
                                    <button className="eliminar" onClick={cancelarEdicion} style={{ padding: '0 15px', borderRadius: '8px' }}>
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="pagos-panel">
                            <h3>Pagos Pendientes</h3>
                            <div className="pagos-lista-pendientes">
                                {pagosPendientes.map(pago => (
                                    <div key={pago.id} className="pagos-item-pendiente">
                                        <div>
                                            <div className="pagos-item-nombre">{pago.nombre}</div>
                                            <div className="pagos-item-fecha">Vence el {pago.fechaVence}</div>
                                        </div>
                                        <div className="pagos-item-monto">S/. {pago.monto}</div>
                                    </div>
                                ))}
                            </div>
                            <button
                                type="button"
                                className="pagos-ver-todos"
                                onClick={() => setTabActivo("historial")}
                            >
                                Ver Todos
                            </button>
                        </div>
                    </div>
                )}

                {tabActivo === "historial" && (
                    <div>
                        <div className="busqueda">
                            <div className="buscador">
                                <FaSearch className="icono-buscar" />
                                <input
                                    type="text"
                                    placeholder="Buscar en el historial..."
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                />
                            </div>
                        </div>

                        <table>
                            <thead>
                                <tr>
                                    <th>Recibo</th>
                                    <th>Socio</th>
                                    <th>Membresía</th>
                                    <th>Método</th>
                                    <th>Monto</th>
                                    <th>Fecha</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagosFiltrados.length === 0 ? (
                                    <tr><td colSpan="7" className="texto-centrado">No hay pagos registrados aún.</td></tr>
                                ) : (
                                    pagosFiltrados.map((pago) => (
                                        <tr key={pago.id}>
                                            <td>{pago.id}</td>
                                            <td>
                                                <span style={{ fontWeight: '600', color: '#fff' }}>
                                                    {pago.socio}
                                                </span>
                                            </td>
                                            <td>{pago.membresia}</td>
                                            <td>{pago.metodo}</td>
                                            <td className="monto-verde">S/. {pago.monto}</td>
                                            <td>{pago.fecha}</td>
                                            <td className="acciones">
                                                <button className="editar" onClick={() => editarPago(pago)}>
                                                    <FaEdit />
                                                </button>
                                                <button className="eliminar" onClick={() => eliminarPago(pago.id)}>
                                                    <FaTrash />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Pagos;