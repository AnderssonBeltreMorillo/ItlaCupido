import { useState } from "react";
import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Register() {
  const [datos, setDatos] = useState({ nombre: "", apellido: "", email: "", clave: "" });

  const registrar = async (e) => {
    e.preventDefault();
    try {
      const credencial = await createUserWithEmailAndPassword(auth, datos.email, datos.clave);
      
      await setDoc(doc(db, "usuarios", credencial.user.uid), {
        nombre: datos.nombre,
        apellido: datos.apellido,
        usuario: datos.email
      });
      alert("Cuenta creada para " + datos.nombre);
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <form onSubmit={registrar}>
      <h2>Crear Cuenta ITLASIANA</h2>
      <input type="text" placeholder="Nombre" onChange={e => setDatos({...datos, nombre: e.target.value})} required />
      <input type="text" placeholder="Apellido" onChange={e => setDatos({...datos, apellido: e.target.value})} required />
      <input type="email" placeholder="Usuario (Email)" onChange={e => setDatos({...datos, email: e.target.value})} required />
      <input type="password" placeholder="Clave" onChange={e => setDatos({...datos, clave: e.target.value})} required />
      <button type="submit">Registrar</button>
    </form>
  );
}