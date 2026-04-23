"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Acompanhar() {
  const [fila, setFila] = useState<any[]>([]);
  const [atual, setAtual] = useState<any>(null);

  async function carregar() {
    try {
      const res = await fetch("/api/fila");
      const data = await res.json();
      setFila(data.fila ?? []);
      setAtual(data.atual ?? null);
    } catch {
      // mantém o estado anterior em caso de erro de rede
    }
  }

  useEffect(() => {
    carregar();
    const interval = setInterval(carregar, 3000);
    return () => clearInterval(interval);
  }, []);

  // Ícone do header: monitor/tela
  const iconHeader = (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <path d="M8 21h8M12 17v4"/>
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
        titulo="Painel de Atendimento"
        subtitulo="Fila em tempo real · Atualização automática"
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
        {/* Senha sendo chamada agora */}
        <section style={{ marginBottom: "28px" }}>
          <p
            style={{
              margin: "0 0 10px 0",
              fontSize: "13px",
              fontWeight: 600,
              color: "#6b7280",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Chamando agora
          </p>
          <div
            style={{
              backgroundColor: "#dc2626",
              borderRadius: "16px",
              padding: "32px 24px",
              textAlign: "center",
              color: "#ffffff",
              boxShadow: "0 4px 20px rgba(220,38,38,0.35)",
            }}
          >
            <p
              style={{
                margin: "0 0 6px 0",
                fontSize: "14px",
                fontWeight: 500,
                opacity: 0.85,
              }}
            >
              Senha atual
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "72px",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-2px",
              }}
            >
              {atual?.numero || "—"}
            </p>
            {atual?.servico && (
              <span
                style={{
                  display: "inline-block",
                  marginTop: "14px",
                  backgroundColor: "rgba(255,255,255,0.2)",
                  borderRadius: "20px",
                  padding: "4px 16px",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                {atual.servico}
              </span>
            )}
          </div>
        </section>

        {/* Próximas senhas */}
        <section>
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
            Próximas senhas ({fila.length})
          </p>

          {fila.length === 0 ? (
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                padding: "32px",
                textAlign: "center",
                color: "#9ca3af",
                border: "1px solid #e5e7eb",
              }}
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d1d5db"
                strokeWidth="1.5"
                style={{ margin: "0 auto 12px", display: "block" }}
              >
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
              <p style={{ margin: 0, fontSize: "14px" }}>
                Nenhuma senha na fila no momento
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {fila.map((s, index) => {
                const isProxima = index === 0;
                return (
                  <div
                    key={s._id}
                    style={{
                      backgroundColor: "#ffffff",
                      borderRadius: "12px",
                      padding: "16px 20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      border: isProxima ? "2px solid #eab308" : "1px solid #e5e7eb",
                      boxShadow: isProxima
                        ? "0 2px 12px rgba(234,179,8,0.2)"
                        : "0 1px 3px rgba(0,0,0,0.05)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      {/* Posição na fila */}
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          backgroundColor: isProxima ? "#fef9c3" : "#f3f4f6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 700,
                          fontSize: "13px",
                          color: isProxima ? "#a16207" : "#6b7280",
                        }}
                      >
                        {index + 1}º
                      </div>

                      {/* Número e serviço */}
                      <div>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "22px",
                            fontWeight: 700,
                            color: "#111827",
                            lineHeight: 1,
                          }}
                        >
                          {s.numero}
                        </p>
                        {s.servico && (
                          <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#6b7280" }}>
                            {s.servico}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Badge "Próxima" */}
                    {isProxima && (
                      <span
                        style={{
                          backgroundColor: "#eab308",
                          color: "#ffffff",
                          fontSize: "11px",
                          fontWeight: 700,
                          padding: "4px 12px",
                          borderRadius: "20px",
                          letterSpacing: "0.5px",
                          textTransform: "uppercase",
                        }}
                      >
                        Próxima
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}