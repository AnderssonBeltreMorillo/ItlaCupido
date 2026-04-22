import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Muro from "./Muro";
import Register from "./Register";
import Login from "./Login";
import MakeConfession from "./MakeConfession";
import './App.css';

function App() {
  return (
    <Router>
      <header style={{ padding: "20px", textAlign: "center", background: "#d32f2f", color: "white" }}>
        <h1>ITLA Cupido 💘</h1>
        <nav style={{ marginTop: "10px" }}>
          <Link to="/" style={navStyle}>Muro</Link>
          <Link to="/register" style={navStyle}>Registrarse</Link>
          <Link to="/login" style={navStyle}>Iniciar Sesión</Link>
          <Link to="/confesar" style={navStyle}>Hacer Confesión</Link>
        </nav>
      </header>

      <main style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
        <Routes>
          <Route path="/" element={<Muro />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/confesar" element={<MakeConfession />} />
        </Routes>
      </main>
    </Router>
  );
}

const navStyle = {
  margin: "0 10px",
  color: "white",
  textDecoration: "none",
  fontWeight: "bold"
};

export default App;