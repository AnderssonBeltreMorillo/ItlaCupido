import { useState, useEffect } from "react";
import { db, auth } from "./firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

export default function MakeConfession() {
  const [usuarios, setUsuarios] = useState([]);
  const [destinatario, setDestinatario] = useState("");
  const [otroNombre, setOtroNombre] = useState("");
  const [cuerpo, setCuerpo] = useState("");
  

  const [esPublica, setEsPublica] = useState(true); 
  const [esAnonimo, setEsAnonimo] = useState(false); 

  useEffect(() => {
    const obtenerUsuarios = async () => {
      const querySnapshot = await getDocs(collection(db, "usuarios"));
      setUsuarios(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    obtenerUsuarios();
  }, []);

  const enviar = async (e) => {
    e.preventDefault();
    
    
    const nombreDestinatario = destinatario === "OTRO" ? otroNombre : destinatario;
    
    
    const autorPublico = esAnonimo ? "Anónimo" : auth.currentUser.email;

    try {
      await addDoc(collection(db, "declaraciones"), {
        autor: autorPublico,
        destinatario: nombreDestinatario,
        cuerpo: cuerpo,
        esPublica: esPublica, 
        fecha: new Date()
      });
      alert("¡Confesión enviada con éxito!");
      // Limpiar campos
      setCuerpo("");
      setOtroNombre("");
    } catch (error) {
      alert("Error al enviar: " + error.message);
    }
  };

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h2>Hacer Confesión en ITLA Cupido</h2>
      <form onSubmit={enviar}>
        {/* Selección de Destinatario  */}
        <label>Destinatario (Requerido):</label><br/>
        <select onChange={e => setDestinatario(e.target.value)} required style={{width: '100%', marginBottom: '10px'}}>
          <option value="">-- Selecciona tu crush --</option>
          {usuarios.map(u => (
            <option key={u.id} value={`${u.nombre} ${u.apellido}`}>{u.nombre} {u.apellido}</option>
          ))}
          <option value="OTRO">OTRO</option>
        </select>

        {/* Campo manual si elige OTRO  */}
        {destinatario === "OTRO" && (
          <input 
            type="text" 
            placeholder="Introduce el nombre de tu crush" 
            onChange={e => setOtroNombre(e.target.value)} 
            required 
            style={{width: '100%', marginBottom: '10px'}}
          />
        )}

        <textarea 
          placeholder="Escribe aquí tu declaración de amor..." 
          onChange={e => setCuerpo(e.target.value)} 
          required 
          style={{width: '100%', height: '100px', marginBottom: '10px'}}
        />

        {/* Opción de Anonimato  */}
        <label style={{display: 'block'}}>
          <input type="checkbox" checked={esAnonimo} onChange={e => setEsAnonimo(e.target.checked)} />
          Hacer esta declaración de forma ANÓNIMA
        </label>

        {/* Opción de Visibilidad (Público/Privado)  */}
        <label style={{display: 'block', marginBottom: '20px'}}>
          <input type="checkbox" checked={esPublica} onChange={e => setEsPublica(e.target.checked)} />
          Declaración pública (visible para todos)
        </label>

        <button type="submit" style={{padding: '10px 20px', cursor: 'pointer'}}>Hacer confesión</button>
      </form>
    </div>
  );
}