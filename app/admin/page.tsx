"use client";
 
import { useState, useEffect } from "react";
 
export default function Painel() {
  const [carregando, setCarregando] = useState(false);
  const [atual, setAtual] = useState<any>(null);
  const [anterior, setAnterior] = useState<any>(null);
  const [totalFila, setTotalFila] = useState<number>(0);
  const [animando, setAnimando] = useState(false);
 
  async function carregarFila() {
    const res = await fetch("/api/fila");
    const data = await res.json();
    setAtual(data.atual);
    setTotalFila(data.fila?.length ?? 0);
  }
 
  useEffect(() => {
    carregarFila();
    const interval = setInterval(carregarFila, 5000);
    return () => clearInterval(interval);
  }, []);
 
  async function chamar() {
    setCarregando(true);
    setAnterior(atual);
    await fetch("/api/atendimento", { method: "POST" });
    await carregarFila();
    setCarregando(false);
    setAnimando(true);
    setTimeout(() => setAnimando(false), 600);
  }
 
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
 
      {/* Header */}
      <header style={{
        backgroundColor: "#1e3a8a",
        color: "#ffffff",
        padding: "16px 32px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
      }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2"/>
          <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
          <line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
        </svg>
        <div>
          <h1 style={{ margin: 0, fontSize: "20px", fontWeight: 700, letterSpacing: "0.3px" }}>
            Painel do Atendente
          </h1>
          <p style={{ margin: 0, fontSize: "12px", opacity: 0.8 }}>Controle de chamada de senhas</p>
        </div>
        <div style={{
          marginLeft: "auto",
          backgroundColor: "rgba(255,255,255,0.15)",
          borderRadius: "20px",
          padding: "4px 14px",
          fontSize: "12px",
          display: "flex",
          alignItems: "center",
          gap: "6px"
        }}>
          <span style={{
            width: "8px", height: "8px", borderRadius: "50%",
            backgroundColor: "#4ade80", display: "inline-block",
            animation: "pulse 2s infinite"
          }}/>
          Atendimento ativo
        </div>
      </header>
 
      <main style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 16px" }}>
 
        {/* Senha atual em atendimento */}
        <section style={{ marginBottom: "24px" }}>
          <p style={{ margin: "0 0 10px 0", fontSize: "13px", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", letterSpacing: "1px" }}>
            Em atendimento agora
          </p>
          <div style={{
            backgroundColor: atual ? "#dc2626" : "#e5e7eb",
            borderRadius: "16px",
            padding: "28px 24px",
            textAlign: "center",
            color: atual ? "#ffffff" : "#9ca3af",
            boxShadow: atual ? "0 4px 20px rgba(220,38,38,0.3)" : "none",
            transition: "all 0.3s ease",
            animation: animando ? "pop 0.4s ease" : "none"
          }}>
            <p style={{ margin: "0 0 6px 0", fontSize: "13px", fontWeight: 500, opacity: 0.85 }}>
              Senha atual
            </p>
            <p style={{
              margin: 0,
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-2px"
            }}>
              {atual?.numero || "—"}
            </p>
            {atual?.servico && (
              <span style={{
                display: "inline-block",
                marginTop: "12px",
                backgroundColor: "rgba(255,255,255,0.2)",
                borderRadius: "20px",
                padding: "4px 16px",
                fontSize: "13px",
                fontWeight: 500
              }}>
                {atual.servico}
              </span>
            )}
          </div>
        </section>
 
        {/* Estatísticas */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "24px" }}>
          <div style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            padding: "16px 20px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
          }}>
            <p style={{ margin: "0 0 4px 0", fontSize: "12px", color: "#6b7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px" }}>
              Na fila
            </p>
            <p style={{ margin: 0, fontSize: "32px", fontWeight: 800, color: "#111827", lineHeight: 1 }}>
              {totalFila}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#9ca3af" }}>aguardando</p>
          </div>
 
          <div style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            padding: "16px 20px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
          }}>
            <p style={{ margin: "0 0 4px 0", fontSize: "12px", color: "#6b7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px" }}>
              Anterior
            </p>
            <p style={{ margin: 0, fontSize: "32px", fontWeight: 800, color: "#9ca3af", lineHeight: 1 }}>
              {anterior?.numero || "—"}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#9ca3af" }}>última chamada</p>
          </div>
        </div>
 
        {/* Botão principal */}
        <section>
          <p style={{ margin: "0 0 12px 0", fontSize: "13px", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", letterSpacing: "1px" }}>
            Ação
          </p>
          <button
            onClick={chamar}
            disabled={carregando || totalFila === 0}
            style={{
              width: "100%",
              backgroundColor: carregando || totalFila === 0 ? "#9ca3af" : "#dc2626",
              color: "#ffffff",
              border: "none",
              borderRadius: "14px",
              padding: "20px",
              fontSize: "18px",
              fontWeight: 700,
              cursor: carregando || totalFila === 0 ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              boxShadow: carregando || totalFila === 0 ? "none" : "0 4px 20px rgba(220,38,38,0.35)",
              transition: "all 0.15s ease",
              letterSpacing: "0.3px"
            }}
            onMouseEnter={e => {
              if (!carregando && totalFila > 0) e.currentTarget.style.backgroundColor = "#b91c1c";
            }}
            onMouseLeave={e => {
              if (!carregando && totalFila > 0) e.currentTarget.style.backgroundColor = "#dc2626";
            }}
          >
            {carregando ? (
              <>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}>
                  <path d="M21 12a9 9 0 11-6.219-8.56"/>
                </svg>
                Chamando...
              </>
            ) : (
              <>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/>
                </svg>
                Chamar Próxima Senha
              </>
            )}
          </button>
 
          {totalFila === 0 && !carregando && (
            <p style={{ margin: "10px 0 0", textAlign: "center", fontSize: "13px", color: "#9ca3af" }}>
              Nenhuma senha na fila no momento
            </p>
          )}
        </section>
 
      </main>
 
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pop {
          0% { transform: scale(1); }
          50% { transform: scale(1.03); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}