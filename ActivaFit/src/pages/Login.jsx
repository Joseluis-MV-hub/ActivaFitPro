import "./../styles/Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaDumbbell, FaUser, FaLock } from "react-icons/fa";
import heroImg from "../img/hero_login_activafit.png";

function Login() {
    const navigate = useNavigate();

    const [usuario, setUsuario] = useState("");
    const [password, setPassword] = useState("");

    const iniciarSesion = (e) => {
        e.preventDefault();
        if (!usuario || !password) {
            alert("Ingresa tu usuario y contraseña.");
            return;
        }
        navigate("/dashboard");
    };

    return (
        <div 
            className="login-container"
            style={{
                // El gradiente oscuro asegura que el texto sea legible frente a la imagen
                backgroundImage: `
linear-gradient(
rgba(0,0,0,0.25),
rgba(0,0,0,0.35)
),
url(${heroImg})`
            }}
        >

            {/* Barra superior */}
            <header className="login-topbar">
                <div className="login-brand">
                    <FaDumbbell className="login-brand-icon" />
                    <span>ACTIVAFIT</span>
                </div>
                <nav className="login-nav">
                    <a href="#login">Iniciar sesión</a>
                    <Link to="/registro">Crear cuenta</Link>
                </nav>
            </header>

            {/* HERO */}
            <div className="login-hero">
                <div className="login-hero-text">
                    <p className="login-kicker">Bienvenido de vuelta</p>
                    <h1>
                        FUERZA <span>&amp;</span> <br /> DISCIPLINA
                    </h1>
                    <p className="login-subtitle">
                        Transforma tu cuerpo, fortalece tu mente.
                    </p>
                </div>

                <div className="login-right" id="login">
                    <form className="login-form" onSubmit={iniciarSesion}>
                        <h2>Iniciar Sesión</h2>

                        <label className="login-field">
                            <FaUser className="login-field-icon" />
                            <input
                                type="text"
                                placeholder="Usuario"
                                value={usuario}
                                onChange={(e) => setUsuario(e.target.value)}
                            />
                        </label>

                        <label className="login-field">
                            <FaLock className="login-field-icon" />
                            <input
                                type="password"
                                placeholder="Contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </label>

                        <button type="submit">
                            Ingresar
                        </button>

                        <p>
                            ¿No tienes una cuenta?
                            <Link to="/registro"> Regístrate aquí</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;