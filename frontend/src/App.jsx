import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000";

function App() {
  const [mensagens, setMensagens] = useState([]);
  const [texto, setTexto] = useState("");

  const carregar = async () => {
    const res = await axios.get(API + "/mensagens");
    setMensagens(res.data);
  };

  const enviar = async () => {
    if (!texto) return;
    await axios.post(API + "/mensagens", { texto });
    setTexto("");
    carregar();
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>App Docker React 🚀</h1>

      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite uma mensagem"
      />
      <button onClick={enviar}>Enviar</button>

      <ul>
        {mensagens.map((m) => (
          <li key={m.id}>{m.texto}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;