import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importación de las páginas
import Login from "./pages/Login";
import Registro from "./pages/Registro"; // Corrección: esta página existía pero nunca estaba enrutada (bug: el link "Regístrate aquí" llevaba a un 404)
import Dashboard from "./pages/Dashboard";
import Socios from "./pages/Socios";
import Membresias from "./pages/Membresias";
import Pagos from "./pages/Pagos";
import Clases from "./pages/Clases";
import Reportes from "./pages/Reportes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta principal: Login */}
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} /> {/* Corrección: ruta agregada; antes solo existía en el archivo duplicado routes/AppRoutes.jsx, que nunca era usado por main.jsx */}

        {/* Rutas del sistema administrativo */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/socios" element={<Socios />} />
        <Route path="/membresias" element={<Membresias />} />
        <Route path="/pagos" element={<Pagos />} />
        <Route path="/clases" element={<Clases />} />
        <Route path="/reportes" element={<Reportes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
