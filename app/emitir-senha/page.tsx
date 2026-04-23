"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function EmitirSenha() {
  const [senha, setSenha] = useState<any>(null);
  const [carregando, setCarregando] = useState<string | null>(null);

  async function emitir(servico: string) {
    setCarregando(servico);
    const res = await fetch("/api/senhas", {
      method: "POST",
      body: JSON.stringify({ servico }),
    });
    const data = await res.json();
    setSenha({ ...data, servico });
    setCarregando(null);
  }

  function novaSenha() {
    setSenha(null);
  }

  const servicos = [
    {
      id: "INSS",
      label: "INSS",
      descricao: "Previdência Social",
      cor: "#2563eb",
      corClara: "#eff6ff",
      corBorda: "#bfdbfe",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      ),
    },
    {
      id: "SUS",
      label: "SUS",
      descricao: "Saúde Pública",
      cor: "#16a34a",
      corClara: "#f0fdf4",
      corBorda: "#bbf7d0",
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
        </svg>
      ),
    },
  ];

  // Ícone do header: documento com "+"
  const iconHeader = (
    <>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="12" y1="18" x2="12" y2="12"/>
      <line x1="9" y1="15" x2="15" y2="15"/>
    </>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header
        titulo="Emitir Senha"
        subtitulo="Selecione o serviço desejado"
        icon={iconHeader}
      />

      <main
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "32px 16px",
          width: "100%",
          flex: 1,
        }}
      >
        {!senha ? (
          <>
            <p
              style={{
                margin: "0 0 12px 0",
                fontSize: "13px",
                fontWeight: 600,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Serviços disponíveis
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {servicos.map((s) => (
                <button
                  key={s.id}
                  onClick={() => emitir(s.id)}
                  disabled={carregando !== null}
                  style={{
                    backgroundColor: "#ffffff",
                    border: `2px solid ${carregando === s.id ? s.cor : "#e5e7eb"}`,
                    borderRadius: "16px",
                    padding: "20px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    cursor: carregando !== null ? "not-allowed" : "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                    opacity: carregando !== null && carregando !== s.id ? 0.5 : 1,
                    width: "100%",
                  }}
                  onMouseEnter={(e) => {
                    if (!carregando) {
                      e.currentTarget.style.borderColor = s.cor;
                      e.currentTarget.style.boxShadow = `0 4px 16px ${s.cor}22`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!carregando) {
                      e.currentTarget.style.borderColor = "#e5e7eb";
                      e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)";
                    }
                  }}
                >
                  {/* Ícone do serviço */}
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "14px",
                      backgroundColor: s.corClara,
                      border: `1px solid ${s.corBorda}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: s.cor,
                      flexShrink: 0,
                    }}
                  >
                    {carregando === s.id ? (
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={s.cor}
                        strokeWidth="2"
                        style={{ animation: "spin 1s linear infinite" }}
                      >
                        <path d="M21 12a9 9 0 11-6.219-8.56"/>
                      </svg>
                    ) : (
                      s.icon
                    )}
                  </div>

                  {/* Título e descrição */}
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#111827" }}>
                      {s.label}
                    </p>
                    <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#6b7280" }}>
                      {s.descricao}
                    </p>
                  </div>

                  {/* Badge de ação */}
                  <div
                    style={{
                      backgroundColor: s.cor,
                      color: "#ffffff",
                      borderRadius: "10px",
                      padding: "8px 18px",
                      fontSize: "13px",
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {carregando === s.id ? "Emitindo..." : "Emitir senha"}
                  </div>
                </button>
              ))}
            </div>

            {/* Aviso */}
            <div
              style={{
                marginTop: "24px",
                backgroundColor: "#fefce8",
                border: "1px solid #fde047",
                borderRadius: "12px",
                padding: "14px 18px",
                display: "flex",
                gap: "10px",
                alignItems: "flex-start",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#eab308"
                strokeWidth="2"
                style={{ marginTop: "1px", flexShrink: 0 }}
              >
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              <p style={{ margin: 0, fontSize: "13px", color: "#713f12", lineHeight: "1.5" }}>
                Retire apenas uma senha por vez. Aguarde ser chamado e dirija-se ao guichê indicado.
              </p>
            </div>
          </>
        ) : (
          /* Senha emitida */
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <p
              style={{
                margin: "0 0 12px 0",
                fontSize: "13px",
                fontWeight: 600,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Senha emitida
            </p>

            {/* Card da senha */}
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                padding: "40px 24px",
                textAlign: "center",
                border: "1px solid #e5e7eb",
                boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                marginBottom: "16px",
              }}
            >
              {/* Badge do serviço */}
              <span
                style={{
                  display: "inline-block",
                  backgroundColor: senha.servico === "INSS" ? "#eff6ff" : "#f0fdf4",
                  color: senha.servico === "INSS" ? "#2563eb" : "#16a34a",
                  border: `1px solid ${senha.servico === "INSS" ? "#bfdbfe" : "#bbf7d0"}`,
                  borderRadius: "20px",
                  padding: "4px 16px",
                  fontSize: "13px",
                  fontWeight: 700,
                  marginBottom: "20px",
                }}
              >
                {senha.servico}
              </span>

              <p style={{ margin: "0 0 8px 0", fontSize: "14px", color: "#6b7280", fontWeight: 500 }}>
                Sua senha é
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "80px",
                  fontWeight: 800,
                  color: "#111827",
                  lineHeight: 1,
                  letterSpacing: "-2px",
                }}
              >
                {senha.numero}
              </p>
              <p style={{ margin: "16px 0 0", fontSize: "13px", color: "#9ca3af" }}>
                Guarde este número e aguarde ser chamado
              </p>
            </div>

            {/* Aviso */}
            <div
              style={{
                backgroundColor: "#fefce8",
                border: "1px solid #fde047",
                borderRadius: "12px",
                padding: "14px 18px",
                display: "flex",
                gap: "10px",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#eab308"
                strokeWidth="2"
                style={{ flexShrink: 0 }}
              >
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <p style={{ margin: 0, fontSize: "13px", color: "#713f12" }}>
                Acompanhe a fila no painel e fique atento ao seu número.
              </p>
            </div>

            {/* Botão emitir outra */}
            <button
              onClick={novaSenha}
              style={{
                width: "100%",
                backgroundColor: "#f3f4f6",
                color: "#374151",
                border: "1px solid #d1d5db",
                borderRadius: "12px",
                padding: "14px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e5e7eb")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f3f4f6")}
            >
              Emitir outra senha
            </button>
          </div>
        )}
      </main>

      <Footer />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}