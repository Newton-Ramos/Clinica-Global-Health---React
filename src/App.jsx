import { useState } from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.css";
import { pt } from "flatpickr/dist/l10n/pt";

import Home from "./home";
import InfoMedicos from "./InfoMedicos";
import './styles.css';  // O CSS já está sendo importado corretamente

export default function App() {
  const [pagina, setPagina] = useState("home");
  const [modalAberto, setModalAberto] = useState(false);
  const [mostrarResumo, setMostrarResumo] = useState(false);
  const [horarios, setHorarios] = useState([]);

  const [form, setForm] = useState({
    nomeCompleto: "",
    cpf: "",
    telefone: "",
    dataConsulta: null,
    horaConsulta: "",
    especialidade: "",
    medico: null,
  });

  const [errors, setErrors] = useState({});

  function abrirModal(medico) {
    setForm((prev) => ({
      ...prev,
      medico,
      especialidade: medico.especialidade,
    }));
    setModalAberto(true);

    // Bloqueia a rolagem da página quando o modal é aberto
    document.body.style.overflow = 'hidden'; // Desativa a rolagem do body
  }

  function fecharModal() {
    setModalAberto(false);

    // Restaura a rolagem da página quando o modal é fechado
    document.body.style.overflow = 'auto'; // Reativa a rolagem do body
  }

  function handleDataConsultaChange([date]) {
    setForm((prev) => ({ ...prev, dataConsulta: date }));

    const lista = [];
    for (let h = 8; h <= 17; h++) {
      lista.push(`${h.toString().padStart(2, "0")}:00`);
      lista.push(`${h.toString().padStart(2, "0")}:30`);
    }
    lista.push("18:00");
    setHorarios(lista);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "nomeCompleto") {
      const regex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]*$/;
      if (regex.test(value)) {
        setForm((prev) => ({ ...prev, [name]: value }));
      }
    } else if (name === "cpf") {
      let v = value.replace(/\D/g, "");
      if (v.length > 11) v = v.slice(0, 11);
      v = v.replace(/(\d{3})(\d)/, "$1.$2");
      v = v.replace(/(\d{3})(\d)/, "$1.$2");
      v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
      setForm((prev) => ({ ...prev, [name]: v }));
    } else if (name === "telefone") {
      let v = value.replace(/\D/g, "");
      if (v.length > 11) v = v.slice(0, 11);
      v = v.replace(/^(\d{2})(\d)/, "($1) $2");
      v = v.replace(/(\d{5})(\d)/, "$1-$2");
      setForm((prev) => ({ ...prev, [name]: v }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  }

  function validarCampos() {
    const newErrors = {};
    if (!form.nomeCompleto.trim()) newErrors.nomeCompleto = "Nome obrigatório";
    if (!form.cpf.trim() || form.cpf.length !== 14) newErrors.cpf = "CPF inválido";
    if (!form.telefone.trim() || form.telefone.length < 14) newErrors.telefone = "Telefone inválido";
    if (!form.dataConsulta) newErrors.dataConsulta = "Data obrigatória";
    if (!form.horaConsulta) newErrors.horaConsulta = "Hora obrigatória";
    if (!form.medico) newErrors.medico = "Selecione um médico";
    return newErrors;
  }

  function finalizarAgendamento() {
    const validationErrors = validarCampos();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    localStorage.setItem("nome", form.nomeCompleto);
    setMostrarResumo(true);
  }

  /* =================== RESUMO DO AGENDAMENTO =================== */
  if (mostrarResumo) {
    return (
      <div style={{ padding: 0, textAlign: "center", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

        <div className="no-print" style={{ marginBottom: 20, display: "flex", justifyContent: "center", gap: 10 }}>
          <button onClick={() => window.print()}>Imprimir</button>
          <button
            onClick={() => {
              setMostrarResumo(false);
              setPagina("home");
              setForm({
                nomeCompleto: "",
                cpf: "",
                telefone: "",
                dataConsulta: null,
                horaConsulta: "",
                especialidade: "",
                medico: null,
              });
              setModalAberto(false);
            }}
          >
            Home
          </button>
        </div>

        {/* Resumo do Agendamento */}
        <div className="print-area">
          <img
            src="/Assets/Logo Global Health.png"
            alt="Logo Global Health"
            className="print-logo"
          />

          <h2>Resumo do Agendamento</h2>

          <p><strong>Nome:</strong> {form.nomeCompleto}</p>
          <p><strong>Especialidade:</strong> {form.especialidade}</p>
          <p><strong>Médico:</strong> {form.medico.nome}</p>
          <p>
            <strong>Data e Hora:</strong> {form.dataConsulta.toLocaleDateString()} às {form.horaConsulta}
          </p>
        </div>

        {/* Rodapé uniforme para impressão */}
        <footer className="print-footer">
          Clínica Global Health — Excelência em saúde para toda a família
        </footer>

      </div>
    );
  }

  /* =================== TELA NORMAL =================== */
  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      paddingBottom: 0,
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column"
    }}>

      {pagina === "home" && (
        <>
          <Home
            irParaAgendamento={() => setPagina("agendamento")}
            abrirModal={abrirModal}
          />

          {/* Rodapé da página inicial */}
          <footer className="footer">
            Clínica Global Health — Excelência em saúde para toda a família
          </footer>

          {modalAberto && form.medico && (
            <div style={overlayStyle} onClick={fecharModal}>
              <div
                style={{
                  ...modalStyle,
                  maxWidth: 500,
                  maxHeight: "80vh",
                  overflowY: "auto",
                  padding: 20,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={form.medico.foto}
                  alt={form.medico.nome}
                  style={{
                    width: "100%",
                    height: "auto",
                    objectFit: "cover",
                    borderRadius: 10,
                    marginBottom: 15
                  }}
                />

                <h3>{form.medico.nome}</h3>
                {form.medico.crm && <p><strong>CRM:</strong> {form.medico.crm}</p>}
                <p><strong>Especialidade:</strong> {form.medico.especialidade}</p>
                {form.medico.bio && <p><strong>Bio:</strong> {form.medico.bio}</p>}
                {form.medico.disponibilidade && <p><strong>Disponibilidade:</strong> {form.medico.disponibilidade}</p>}

                <button onClick={fecharModal} style={{ marginTop: 15 }}>Voltar</button>
              </div>
            </div>
          )}
        </>
      )}

      {pagina === "agendamento" && (
        <>
          <div style={{ padding: 20, flex: 1 }}>
            <button onClick={() => {
              setPagina("home");
              setForm(prev => ({ ...prev, medico: null }));
              setModalAberto(false);
            }}>← Voltar</button>

            <h1>Escolha seu médico</h1>
            <InfoMedicos abrirModal={abrirModal} />

            <h1>Formulário de Agendamento</h1>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                finalizarAgendamento();
              }}
              style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: 500 }}
            >
              <input name="nomeCompleto" placeholder="Nome Completo" value={form.nomeCompleto} onChange={handleChange} />
              {errors.nomeCompleto && <span style={{ color: "red" }}>{errors.nomeCompleto}</span>}

              <input name="cpf" placeholder="CPF" value={form.cpf} onChange={handleChange} />
              {errors.cpf && <span style={{ color: "red" }}>{errors.cpf}</span>}

              <input name="telefone" placeholder="Telefone" value={form.telefone} onChange={handleChange} />
              {errors.telefone && <span style={{ color: "red" }}>{errors.telefone}</span>}

              <Flatpickr
                options={{ dateFormat: "d/m/Y", minDate: "today", locale: pt }}
                value={form.dataConsulta}
                onChange={handleDataConsultaChange}
                placeholder="Data da Consulta"
              />

              <select name="horaConsulta" value={form.horaConsulta} onChange={handleChange}>
                <option value="">-- Selecione o horário --</option>
                {horarios.map((h) => <option key={h} value={h}>{h}</option>)}
              </select>

              <input name="especialidade" placeholder="Especialidade" value={form.especialidade} readOnly />

              {errors.medico && <span style={{ color: "red" }}>{errors.medico}</span>}

              <button type="submit">Finalizar Agendamento</button>
            </form>
          </div>

          {/* Rodapé normal para a tela */}
          <footer className="footer">
            Clínica Global Health — Excelência em saúde para toda a família
          </footer>
        </>
      )}
    </div>
  );
}

/* ESTILOS DO MODAL */
const overlayStyle = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0, 0, 0, 0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  background: "#fff",
  borderRadius: 12,
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  position: "relative",
};

const closeBtnStyle = {
  position: "absolute",
  top: 10,
  right: 10,
  fontSize: 18,
  background: "transparent",
  border: "none",
  cursor: "pointer",
};
