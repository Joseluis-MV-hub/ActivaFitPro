import { NavLink, useNavigate } from "react-router-dom";
import { FaDumbbell, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import "../styles/navbar.css";

function Navbar({ titulo }) {
    const navigate = useNavigate();

    const cerrarSesion = () => {
        const confirmar = window.confirm("¿Deseas cerrar sesión?");
        if (confirmar) navigate("/");
    };

    const claseEnlace = ({ isActive }) => (isActive ? "nav-link activo" : "nav-link");

    return (
        <header className="navbar">
            {/* 1. Logo a la izquierda */}
            <div className="navbar-brand">
                <FaDumbbell className="navbar-logo-icon" />
                <span>ACTIVAFIT</span>
            </div>

            {/* 2. Enlaces de navegación centrales */}
            <nav className="navbar-menu">
                <NavLink to="/dashboard" className={claseEnlace}>Inicio</NavLink>
                <NavLink to="/socios" className={claseEnlace}>Socios</NavLink>
                <NavLink to="/membresias" className={claseEnlace}>Membresías</NavLink>
                <NavLink to="/pagos" className={claseEnlace}>Pagos</NavLink>
                <NavLink to="/clases" className={claseEnlace}>Clases</NavLink>
                <NavLink to="/reportes" className={claseEnlace}>Reportes</NavLink>
            </nav>

            {/* 3. Usuario y botón de salir a la derecha */}
            <div className="navbar-right">
                <div className="navbar-usuario">
                    <FaUserCircle className="navbar-icono-usuario" />
                    <span>Hola, <strong>Administrador</strong></span>
                </div>
                <button type="button" className="btn-salir" onClick={cerrarSesion} title="Cerrar sesión">
                    <FaSignOutAlt />
                </button>
            </div>
        </header>
    );
}

export default Navbar;