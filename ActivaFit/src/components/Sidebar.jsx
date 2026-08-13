import { NavLink, useNavigate } from "react-router-dom"; // Corrección: se usa NavLink en vez de Link para poder resaltar la ruta activa
import {
  FaHome,
  FaUsers,
  FaIdCard,
  FaMoneyBillWave,
  FaDumbbell,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";
import "../styles/sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  // Corrección: "Salir" solo navegaba a "/", ahora pide confirmación antes de cerrar sesión
  const cerrarSesion = () => {
    const confirmar = window.confirm("¿Deseas cerrar sesión?");
    if (confirmar) navigate("/");
  };

  // Clase dinámica: agrega "activo" al enlace de la ruta actual (antes ningún link mostraba estado activo)
  const claseEnlace = ({ isActive }) => (isActive ? "activo" : undefined);

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <FaDumbbell className="sidebar-logo-icon" />
        <h2>ACTIVAFIT</h2>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink to="/dashboard" className={claseEnlace}><FaHome /> Inicio</NavLink>
        </li>
        <li>
          <NavLink to="/socios" className={claseEnlace}><FaUsers /> Socios</NavLink>
        </li>
        <li>
          <NavLink to="/membresias" className={claseEnlace}><FaIdCard /> Membresías</NavLink>
        </li>
        <li>
          <NavLink to="/pagos" className={claseEnlace}><FaMoneyBillWave /> Pagos</NavLink>
        </li>
        <li>
          <NavLink to="/clases" className={claseEnlace}><FaDumbbell /> Clases</NavLink>
        </li>
        <li>
          <NavLink to="/reportes" className={claseEnlace}><FaChartBar /> Reportes</NavLink>
        </li>
      </ul>

      <div className="sidebar-footer">
        {/* Corrección: se cambió de <Link> a <button> porque "salir" es una acción, no una simple navegación */}
        <button type="button" className="btn-salir" onClick={cerrarSesion}>
          <FaSignOutAlt /> Salir
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
