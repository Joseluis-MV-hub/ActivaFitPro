import "./../styles/Registro.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react"; // Corrección: se agregó estado para inputs controlados
import { FaDumbbell, FaUser, FaEnvelope, FaIdCard, FaPhone, FaLock } from "react-icons/fa";
import heroImg from "../assets/hero.png";

function Registro() {

    const navigate = useNavigate();

    // Corrección: el formulario no guardaba ningún dato ingresado por el usuario
    const [form, setForm] = useState({
        nombre: "",
        correo: "",
        dni: "",
        telefono: "",
        password: ""
    });

    const actualizarCampo = (campo) => (e) =>
        setForm({ ...form, [campo]: e.target.value }); // Helper reutilizable para no repetir 5 funciones onChange

    const registrar = (e) => {
        e.preventDefault();

        // Corrección: validación mínima antes de "registrar"
        if (!form.nombre || !form.correo || !form.dni || !form.telefono || !form.password) {
            alert("Completa todos los campos para crear tu cuenta.");
            return;
        }

        alert("Usuario registrado correctamente");
        navigate("/");
    };

    return (
        <div className="registro-container">

            {/* Barra superior, misma identidad que el Login */}
            <header className="registro-topbar">
                <div className="registro-brand">
                    <FaDumbbell className="registro-brand-icon" />
                    <span>ACTIVAFIT</span>
                </div>
                <nav className="registro-nav">
                    <Link to="/">Iniciar sesión</Link>
                    <a href="#registro">Crear cuenta</a>
                </nav>
            </header>

            <div className="registro-hero">

                <div className="registro-left" id="registro">
                    <form className="registro-form" onSubmit={registrar}>

                        <h2>Crear Cuenta</h2>

                        <label className="registro-field">
                            <FaUser className="registro-field-icon" />
                            <input
                                type="text"
                                placeholder="Nombre Completo"
                                value={form.nombre}
                                onChange={actualizarCampo("nombre")}
                            />
                        </label>

                        <label className="registro-field">
                            <FaEnvelope className="registro-field-icon" />
                            <input
                                type="email"
                                placeholder="Correo Electrónico"
                                value={form.correo}
                                onChange={actualizarCampo("correo")}
                            />
                        </label>

                        <label className="registro-field">
                            <FaIdCard className="registro-field-icon" />
                            <input
                                type="text"
                                placeholder="DNI"
                                value={form.dni}
                                onChange={actualizarCampo("dni")}
                            />
                        </label>

                        <label className="registro-field">
                            <FaPhone className="registro-field-icon" />
                            <input
                                type="text"
                                placeholder="Teléfono"
                                value={form.telefono}
                                onChange={actualizarCampo("telefono")}
                            />
                        </label>

                        <label className="registro-field">
                            <FaLock className="registro-field-icon" />
                            <input
                                type="password"
                                placeholder="Contraseña"
                                value={form.password}
                                onChange={actualizarCampo("password")}
                            />
                        </label>

                        <button type="submit">
                            Registrarse
                        </button>

                        <p>
                            ¿Ya tienes cuenta?
                            <Link to="/"> Inicia sesión</Link>
                        </p>

                    </form>
                </div>

                <div className="registro-right">
                    <p className="registro-kicker">Únete al equipo</p>
                    <h1>ACTIVAFIT</h1>
                    <p>
                        Únete a nuestra comunidad y alcanza tus objetivos.
                    </p>
                    <img src={heroImg} alt="Atleta entrenando en ActivaFit" className="registro-hero-img" />
                </div>
            </div>
        </div>
    );
}

export default Registro;
