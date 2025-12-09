import React from "react";
import { medicos } from "./InfoMedicos";

export default function Home({ irParaAgendamento, abrirModal }) {
  return (
    <>
      {/* HEADER */}
      <header>
        <div id="logo-container">
          <img id="logo" src="/Assets/Logo Global Health.png" alt="Logo" />
        </div>
        <h1 style={{ color: "white" }}>Clínica Global Health</h1>
        <p id="slogan">Excelência em saúde para toda a família.</p>

        <div id="contato">
          <h2 style={{ color: "white" }}>Contatos</h2>
          <p>Whatsapp: (11) 11111-1111</p>
          <p>Email: contato@globalhealth.com</p>
          <p>Endereço: Rua V, nº X, Bairro Y, Cidade Z - Estado XZ</p>
        </div>
      </header>

      {/* SERVIÇOS */}
      <section>
        <h3>Nossos Serviços</h3>
        <div className="servicos" style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
          <div>
            <img src="/Assets/Consulta Médica.jpg" alt="Consulta Médica" style={{ width: "100%", borderRadius: 8 }} />
            <p><strong>Consultas Médicas:</strong> Clínico geral, ginecologia, pediatria, cardiologia, entre outros.</p>
          </div>
          <div>
            <img src="/Assets/Exames Laboratoriais.jpg" alt="Exames Laboratoriais" style={{ width: "100%", borderRadius: 8 }} />
            <p><strong>Exames Laboratoriais:</strong> Hemograma, glicemia, colesterol, TSH, exames de urina e fezes.</p>
          </div>
          <div>
            <img src="/Assets/Exames de Imagem.jpg" alt="Exames de Imagem" style={{ width: "100%", borderRadius: 8 }} />
            <p><strong>Exames de Imagem:</strong> Ultrassonografia, Raio-X, Mamografia, Tomografia Computadorizada.</p>
          </div>
        </div>
      </section>

      {/* EQUIPE */}
      <section>
        <h3>Nossa Equipe</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            justifyContent: "center",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {medicos.map((doc) => (
            <div
              key={doc.id}
              onClick={() => abrirModal(doc)}
              style={{
                cursor: "pointer",
                background: "#fff",
                padding: "15px",
                borderRadius: "12px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                textAlign: "center",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.15)";
              }}
            >
              <div style={{ width: "100%", borderRadius: "12px", overflow: "hidden", marginBottom: 10 }}>
                <img
                  src={doc.foto}
                  alt={doc.nome}
                  style={{
                    width: "100%",
                    height: "auto", // altura proporcional, não corta
                    display: "block",
                  }}
                />
              </div>
              <h3 style={{ margin: "10px 0 5px 0" }}>{doc.nome}</h3>
              <p style={{ margin: 0 }}>{doc.especialidade}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOTÃO AGENDAMENTO */}
      <div style={{ textAlign: "center", marginTop: 30 }}>
        <button onClick={irParaAgendamento}>Agendar Consulta</button>
      </div>
    </>
  );
}
