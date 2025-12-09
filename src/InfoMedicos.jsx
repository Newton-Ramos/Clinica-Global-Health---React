// src/components/InfoMedicos.jsx
import React, { useState } from "react";

// Lista de médicos exportada para poder usar no Home.jsx
export const medicos = [
  {
    id: 1,
    nome: "Dra. Ana Paula Carvalho",
    especialidade: "Cardiologista",
    foto: "/Assets/Dra. Ana Paula.png",
    bio: "Especialista em cardiologia clínica e preventiva.",
    disponibilidade: "Seg, Qua, Sex – 08:00 às 16:00",
    crm: "CRM 102345-SP",
  },
  {
    id: 2,
    nome: "Dr. Marcos Peres",
    especialidade: "Clínico Geral",
    foto: "/Assets/Dr. Marcos Peres.png",
    bio: "Atendimento geral para adultos e idosos.",
    disponibilidade: "Ter, Qui – 09:00 às 17:00",
    crm: "CRM 892134-SP",
  },
  {
    id: 3,
    nome: "Dra. Cíntia Feldberg",
    especialidade: "Dermatologista",
    foto: "/Assets/Dra. Cíntia Feldberg.png",
    bio: "Cuidados com a pele e estética clínica.",
    disponibilidade: "Seg a Sex – 10:00 às 18:00",
    crm: "CRM 657890-SP",
  },
  {
    id: 4,
    nome: "Dr. Ricardo Lima",
    especialidade: "Neurologista",
    foto: "/Assets/Dr. Ricardo Lima.png",
    bio: "Tratamento de doenças neurológicas e acompanhamento neurológico.",
    disponibilidade: "Seg, Qua, Sex – 09:00 às 16:00",
    crm: "CRM 347821-SP",
  },
  {
    id: 5,
    nome: "Dra. Renata Perini",
    especialidade: "Nutricionista",
    foto: "/Assets/Dra. Renata Perini.png",
    bio: "Consultas nutricionais e acompanhamento de dietas.",
    disponibilidade: "Ter, Qui – 08:00 às 15:00",
    crm: "CRN 123456-SP",
  },
  {
    id: 6,
    nome: "Dra. Karen Nakamura",
    especialidade: "Pediatra",
    foto: "/Assets/Dra. Karen Nakamura.png",
    bio: "Atendimento infantil e acompanhamento do crescimento.",
    disponibilidade: "Seg a Sex – 08:00 às 17:00",
    crm: "CRM 998877-SP",
  },
];

export default function InfoMedicos({ abrirModal }) {
  const [clicado, setClicado] = useState(null);

  const animarClique = (id, medico) => {
    setClicado(id);
    setTimeout(() => {
      abrirModal(medico); // chama função do App.jsx
      setClicado(null);
    }, 200);
  };

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px", // ajustado para ficar mais harmonioso
        }}
      >
        {medicos.map((m) => (
          <div
            key={m.id}
            onClick={() => animarClique(m.id, m)}
            style={{
              cursor: "pointer",
              background: "#fff",
              padding: "10px",
              borderRadius: "10px",
              boxShadow:
                clicado === m.id
                  ? "0 0 20px #00b2b8ff"
                  : "0 2px 10px rgba(0,0,0,0.2)",
              transform: clicado === m.id ? "scale(1.05)" : "scale(1)",
              transition: "0.2s",
              textAlign: "center",
            }}
          >
            <img
              src={m.foto}
              alt={m.nome}
              style={{ width: "100%", borderRadius: "8px", objectFit: "cover" }}
            />
            <h3>{m.nome}</h3>
            <p>{m.especialidade}</p>
            <p>
              <strong>{m.crm}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
