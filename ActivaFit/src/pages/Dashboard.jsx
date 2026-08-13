import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Avisos from "../components/Avisos";
import Table from "../components/Table";
import "../styles/Dashboard.css";

import { FaUsers, FaDumbbell, FaMoneyBillWave } from "react-icons/fa";

function Dashboard() {
    const clasesDeHoy = [
        { hora: "07:00", nombre: "Spinning", instructor: "Ana Carmen" },
        { hora: "08:00", nombre: "Funcional", instructor: "Carlos Ruiz" },
        { hora: "10:00", nombre: "Zumba", instructor: "Laura Perez" }
    ];

    const avisos = [
        "12 Membresías vencen hoy",
        "5 Pagos pendientes",
        "Nueva clase de PreCardio disponible"
    ];

    return (
        <div className="layout-general">
            {/* El Navbar ahora está arriba manejando la navegación horizontal */}
            <Navbar titulo="Resumen General" />

            <div className="contenido dashboard-contenido">
                <h2>Resumen General</h2>

                {/* CONTENEDOR DE TARJETAS */}
                <div className="dashboard-grid">
                    <Card titulo="Socios Activos" valor="150" icono={<FaUsers className="icono-tarjeta" />} color="morado" />
                    <Card titulo="Ingresos del Mes" valor="S/. 4,500" icono={<FaMoneyBillWave className="icono-tarjeta" />} color="verde" />
                    <Card titulo="Membresías por Vencer" valor="12" icono={<FaDumbbell className="icono-tarjeta" />} color="rojo" />
                </div>

                {/* SEGUNDA FILA: Avisos + Clases de hoy */}
                <div className="dashboard-fila-secundaria">
                    <Avisos avisos={avisos} />
                    <Table clases={clasesDeHoy} />
                </div>

                {/* SECCIÓN DE ACTIVIDAD RECIENTE */}
                <div className="actividad-reciente">
                    <h3>Actividad Reciente</h3>
                    <ul>
                        <li>
                            🟢 <span><strong>Juan Perez</strong> renovó su membresía Premium. <span className="fecha-actividad">(Hoy, 10:30 AM)</span></span>
                        </li>
                        <li>
                            🔵 <span>Nuevo socio registrado: <strong>Ana Torres</strong>. <span className="fecha-actividad">(Ayer, 4:15 PM)</span></span>
                        </li>
                        <li>
                            🔴 <span>Membresía de <strong>Carlos Ramirez</strong> vence en 3 días.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;