"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Admin() {
  const [confirmando, setConfirmando] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  async function limpar() {
    setCarregando(true);
    await fetch("/api/senhas", { method: "DELETE" });
    setCarregando(false);
    setConfirmando(false);
    setSucesso(true);
    setTimeout(() => setSucesso(false), 3000);
  }

  // Ícone do header: pessoa/usuário
  const iconHeader = (
    <>
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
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
        titulo="Painel Administrativo"
        subtitulo="Gerenciamento da fila de atendimento"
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
        {/* Toast de sucesso */}
        {sucesso && (
          <div
            style={{
              backgroundColor: "#16a34a",
              color: "#ffffff",
              borderRadius: "12px",
              padding: "14px 20px",
              marginBottom: "24px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              boxShadow: "0 4px 12px rgba(22,163,74,0.3)",
              animation: "fadeIn 0.3s ease",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
            >
              <path d="M20 6L9 17l-5-5"/>
            </svg>
            <span style={{ fontWeight: 600 }}>Fila resetada com sucesso!</span>
          </div>
        )}

        {/* Card de ação — Resetar Fila */}
        <section style={{ marginBottom: "20px" }}>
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
            Ações da fila
          </p>

          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              padding: "24px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              {/* Descrição da ação */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "6px",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      backgroundColor: "#fee2e2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#dc2626"
                      strokeWidth="2"
                    >
                      <polyline points="1 4 1 10 7 10"/>
                      <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
                    </svg>
                  </div>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#111827",
                    }}
                  >
                    Resetar Fila
                  </h2>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    color: "#6b7280",
                    maxWidth: "360px",
                  }}
                >
                  Remove todas as senhas da fila atual. Esta ação não pode ser desfeita.
                </p>
              </div>

              {/* Botão / Confirmação */}
              {!confirmando ? (
                <button
                  onClick={() => setConfirmando(true)}
                  style={{
                    backgroundColor: "#dc2626",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "12px 24px",
                    fontSize: "14px",
                    fontWeight: 700,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    boxShadow: "0 2px 8px rgba(220,38,38,0.3)",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#b91c1c")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#dc2626")}
                >
                  Resetar Fila
                </button>
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    alignItems: "flex-end",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: "12px",
                      color: "#dc2626",
                      fontWeight: 600,
                    }}
                  >
                    Confirmar reset?
                  </p>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => setConfirmando(false)}
                      style={{
                        backgroundColor: "#f3f4f6",
                        color: "#374151",
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        padding: "8px 16px",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={limpar}
                      disabled={carregando}
                      style={{
                        backgroundColor: carregando ? "#9ca3af" : "#dc2626",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "8px 16px",
                        fontSize: "13px",
                        fontWeight: 700,
                        cursor: carregando ? "not-allowed" : "pointer",
                      }}
                    >
                      {carregando ? "Limpando..." : "Confirmar"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Aviso informativo */}
        <div
          style={{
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
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              color: "#713f12",
              lineHeight: "1.5",
            }}
          >
            <strong>Atenção:</strong> resetar a fila irá remover todas as senhas aguardando
            atendimento. Use apenas ao final do expediente ou em situações necessárias.
          </p>
        </div>
      </main>

      <Footer />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}