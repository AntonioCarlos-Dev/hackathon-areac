import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [registros, setRegistros] = useState([]);
  
  // A URL do Swagger!
  const apiUrl = 'https://localhost:7177/api/Registro';

  // Função que vai no C# e busca os dados do SQLite
  const carregarDados = async () => {
    try {
      const resposta = await axios.get(apiUrl);
      setRegistros(resposta.data);
    } catch (erro) {
      toast.error("Erro ao buscar dados do C#. Ele está rodando?");
    }
  };

  // Carrega a lista automaticamente assim que a tela abre
  useEffect(() => {
    carregarDados();
  }, []);

  // Função ativada pelo botão para salvar um dado novo
  const salvarNovoRegistro = async () => {
    try {
      const novoDado = {
        nome: "Foguetudo",
        descricao: "Enviado direto do botão do React!"
      };
      
      // Manda o POST para a API
      await axios.post(apiUrl, novoDado);
      
      toast.success("Sucesso! salvou no banco!");
      carregarDados(); // Atualiza a lista na tela na mesma hora
    } catch (erro) {
      toast.error("Erro ao salvar!");
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
      <h1>Painel do Hackathon 🚀</h1>
      
      <button 
        onClick={salvarNovoRegistro}
        style={{ 
          padding: '12px 24px', cursor: 'pointer', background: '#007bff', 
          color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px' 
        }}
      >
        Salvar no Banco
      </button>

      <h2 style={{ marginTop: '40px' }}>Dados vindos do C# (SQLite):</h2>
      
      <ul style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px' }}>
        {registros.length === 0 ? <p>Carregando...</p> : null}
        
        {registros.map((reg) => (
          <li key={reg.id} style={{ marginBottom: '10px' }}>
            <strong>{reg.nome}</strong>: {reg.descricao}
          </li>
        ))}
      </ul>

      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;