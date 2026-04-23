"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const segmentos = [
  {
    href: "/emitir-senha",
    titulo: "Emitir Senha",
    descricao: "Retire sua senha para ser atendido",
    buttonLabel: "Retirar",
    cor: "#16a34a",
    corClara: "#f0fdf4",
    corBorda: "#bbf7d0",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <line x1="9" y1="9" x2="15" y2="9" />
        <line x1="9" y1="13" x2="15" y2="13" />
        <line x1="9" y1="17" x2="12" y2="17" />
      </svg>
    ),
  },
  {
    href: "/acompanhar",
    titulo: "Acompanhar Fila",
    descricao: "Veja a senha atual e as próximas",
    buttonLabel: "Ver fila",
    cor: "#2563eb",
    corClara: "#eff6ff",
    corBorda: "#bfdbfe",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="7" x2="12" y2="12" />
        <line x1="12" y1="12" x2="15.5" y2="14.5" />
      </svg>
    ),
  },
  {
    href: "/painel",
    titulo: "Painel do Atendente",
    descricao: "Acesso restrito ao atendente",
    buttonLabel: "Acessar",
    cor: "#6b7280",
    corClara: "#f9fafb",
    corBorda: "#e5e7eb",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
];

export default function Home() {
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
      <Header />

      <main
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "40px 16px",
          width: "100%",
          flex: 1,
        }}
      >
        {/* Banner de boas-vindas */}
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
            Bem-vindo
          </p>
          <div
            style={{
              backgroundColor: "#1e3a8a",
              borderRadius: "16px",
              padding: "32px 24px",
              textAlign: "center",
              color: "#ffffff",
              boxShadow: "0 4px 20px rgba(30,58,138,0.3)",
            }}
          >
            <p style={{ margin: "0 0 6px 0", fontSize: "14px", fontWeight: 500, opacity: 0.85 }}>
              Atendimento Digital
            </p>
            <p style={{ margin: 0, fontSize: "22px", fontWeight: 800, lineHeight: 1.3, letterSpacing: "-0.5px" }}>
              Retire sua senha, acompanhe a fila em tempo real ou acesse o painel do atendente.
            </p>
          </div>
        </section>

        {/* Cards de ação */}
        <section style={{ marginBottom: "24px" }}>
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
            O que deseja fazer?
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {segmentos.map((s) => (
              <Link key={s.href} href={s.href} style={{ textDecoration: "none" }}>
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "2px solid #e5e7eb",
                    borderRadius: "16px",
                    padding: "20px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                    width: "100%",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = s.cor;
                    e.currentTarget.style.boxShadow = `0 4px 16px ${s.cor}22`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#e5e7eb";
                    e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)";
                  }}
                >
                  {/* Ícone */}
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
                    {s.icon}
                  </div>

                  {/* Título e descrição */}
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#111827" }}>
                      {s.titulo}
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
                    {s.buttonLabel}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Aviso informativo */}
        <div
          style={{
            backgroundColor: "#fefce8",
            border: "1px solid #fde047",
            borderRadius: "12px",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "13px",
            color: "#713f12",
          }}
        >
          <svg
            width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke="#eab308" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <circle cx="12" cy="17" r="0.5" fill="#eab308" />
          </svg>
          <span>
            Sua presença é necessária quando a senha for chamada. Fique atento ao painel.
          </span>
        </div>
      </main>

      <Footer />
    </div>
  );
}