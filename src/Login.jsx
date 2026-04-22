import { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const navigate = useNavigate();

  const acceder = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, clave);
      navigate("/muro");
    } catch (error) {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <form onSubmit={acceder}>
      <h2>Iniciar Sesión - ITLA Cupido</h2>
      <input type="email" placeholder="Usuario (Email)" onChange={e => setEmail(e.target.value)} required />
      <input type="password" placeholder="Clave" onChange={e => setClave(e.target.value)} required />
      <button type="submit">Entrar</button>
    </form>
  );
}