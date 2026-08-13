import { useState } from 'react';
// ❌ ELIMINADO: import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/admin.css"; 

import {
    FaFileDownload,
    FaSearch,
    FaUsers,
    FaMoneyBillWave
} from "react-icons/fa";

function Reportes() {
    // 1. ESTADO PARA FILTRAR POR TIPO DE REPORTE
    const [tipoReporte, setTipoReporte] = useState("ingresos");
    const [busqueda, setBusqueda] = useState("");

    // 2. DATOS SIMULADOS PARA LOS REPORTES
    const datosIngresos = [
        { id: "R01", concepto: "Pago Membresía Premium - Juan Pérez", fecha: "31/07/2026", monto: "200.00", metodo: "Yape" },
        { id: "R02", concepto: "Pago Membresía Básica - Ana Torres", fecha: "30/07/2026", monto: "80.00", metodo: "Efectivo" },
        { id: "R03", concepto: "Pago Membresía VIP - Carlos Ruiz", fecha: "28/07/2026", monto: "700.00", metodo: "Tarjeta" }
    ];

    const datosAsistencia = [
        { id: "A01", socio: "Juan Pérez", clase: "Spinning", entrenador: "Carlos Fitness", fecha: "31/07/2026" },
        { id: "A02", socio: "Ana Torres", clase: "Yoga", entrenador: "Ana Paz", fecha: "31/07/2026" },
        { id: "A03", socio: "Carlos Ruiz", clase: "Crossfit", entrenador: "Luis Roca", fecha: "30/07/2026" }
    ];

    // 3. LÓGICA DE FILTRADO SEGÚN LA VISTA SELECCIONADA
    const datosActuales = tipoReporte === "ingresos" ? datosIngresos : datosAsistencia;
    
    const datosFiltrados = datosActuales.filter((item) =>
        Object.values(item).some((valor) =>
            valor.toLowerCase().includes(busqueda.toLowerCase())
        )
    );

    return (
        <div className="layout-general">
            <Navbar titulo="Reportes del Sistema" />
            <div className="contenido">
                <h2>Reportes del Sistema</h2>

                {/* TARJETAS DE RESUMEN RÁPIDO */}
                <div className="grid contenedor-tarjetas-reporte">
                    <div className="formulario tarjeta-reporte">
                        <FaMoneyBillWave className="icono-reporte-verde" />
                        <div>
                            <h4 className="subtitulo-reporte">Total Ingresos (Mes)</h4>
                            <p className="texto-valor-reporte">S/. 980.00</p>
                        </div>
                    </div>

                    <div className="formulario tarjeta-reporte">
                        <FaUsers className="icono-reporte-azul" />
                        <div>
                            <h4 className="subtitulo-reporte">Asistencias Registradas</h4>
                            <p className="texto-valor-reporte">142</p>
                        </div>
                    </div>
                </div>

                {/* SELECTOR DE TIPO DE REPORTE Y BOTÓN DE EXPORTAR */}
                <div className="busqueda contenedor-filtros-reporte">
                    <div className="buscador">
                        <FaSearch className="icono-buscar"/>
                        <input 
                            type="text" 
                            placeholder="Filtrar reporte..." 
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                    </div>

                    <select 
                        value={tipoReporte} 
                        onChange={(e) => setTipoReporte(e.target.value)}
                        className="select-reporte"
                    >
                        <option value="ingresos">Reporte de Ingresos</option>
                        <option value="asistencia">Reporte de Asistencias</option>
                    </select>

                    <button className="guardar boton-exportar" onClick={() => alert("Exportando reporte...")}>
                        <FaFileDownload /> Exportar
                    </button>
                </div>

                {/* TABLA DINÁMICA SEGÚN EL REPORTE */}
                <table>
                    {tipoReporte === "ingresos" ? (
                        <>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Concepto / Descripción</th>
                                    <th>Fecha</th>
                                    <th>Método</th>
                                    <th>Monto</th>
                                </tr>
                            </thead>
                            <tbody>
                                {datosFiltrados.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        <td className="texto-negrita">{item.concepto}</td>
                                        <td>{item.fecha}</td>
                                        <td>{item.metodo}</td>
                                        <td className="monto-verde">S/. {item.monto}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </>
                    ) : (
                        <>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Socio</th>
                                    <th>Clase</th>
                                    <th>Entrenador</th>
                                    <th>Fecha</th>
                                </tr>
                            </thead>
                            <tbody>
                                {datosFiltrados.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        <td className="texto-negrita">{item.socio}</td>
                                        <td>{item.clase}</td>
                                        <td>{item.entrenador}</td>
                                        <td>{item.fecha}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </>
                    )}
                </table>

            </div>
        </div>
    );
}

export default Reportes;