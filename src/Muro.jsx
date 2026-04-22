import { useState, useEffect } from "react";
import { db, auth } from "./firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

export default function Muro() {
  const [declaraciones, setDeclaraciones] = useState([]);
  const usuarioLogueado = auth.currentUser;

  useEffect(() => {
    const q = query(collection(db, "declaraciones"), orderBy("fecha", "desc"));
    const desuscribir = onSnapshot(q, (snapshot) => {
      const datos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
     
      setDeclaraciones(datos.filter(d => d.esPublica || usuarioLogueado));
    });
    return () => desuscribir();
  }, [usuarioLogueado]);

  return (
    <div>
      <h2>Muro de Confesiones ❤️</h2>
      {declaraciones.map(d => (
        <div key={d.id} style={{ border: "1px solid red", margin: "10px", padding: "10px", borderRadius: "8px" }}>
          <p><strong>De:</strong> {d.autor}</p>
          <p><strong>Para:</strong> {d.destinatario}</p>
          <p><em>"{d.cuerpo}"</em></p>
          <small>{d.esPublica ? "📢 Pública" : "🔒 Privada (Solo ITLASIANOS)"}</small>
        </div>
      ))}
    </div>
  );
}