import React from "react";

interface HeaderProps {
  titulo?: string;
  subtitulo?: string;
  icon?: React.ReactNode; // conteúdo interno do <svg>
}

// Ícone padrão: calendário/fila
const IconePadrao = () => (
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="4" x2="9" y2="9" />
    <line x1="15" y1="4" x2="15" y2="9" />
    <line x1="7" y1="13" x2="10" y2="13" />
    <line x1="7" y1="16" x2="14" y2="16" />
  </>
);

export default function Header({
  titulo = "Token Generator UniDrummond",
  subtitulo = "Atendimento digital integrado",
  icon,
}: HeaderProps) {
  return (
    <header
      style={{
        backgroundColor: "#1e3a8a",
        color: "#ffffff",
        padding: "16px 32px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      {/* Ícone */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon ?? <IconePadrao />}
      </svg>

      {/* Título e subtítulo */}
      <div>
        <h1
          style={{
            margin: 0,
            fontSize: "20px",
            fontWeight: 700,
            letterSpacing: "0.3px",
          }}
        >
          {titulo}
        </h1>
        <p style={{ margin: 0, fontSize: "12px", opacity: 0.8 }}>
          {subtitulo}
        </p>
      </div>

      {/* Badge "Sistema Online" */}
      <div
        style={{
          marginLeft: "auto",
          backgroundColor: "rgba(255,255,255,0.15)",
          borderRadius: "20px",
          padding: "4px 14px",
          fontSize: "12px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: "#4ade80",
            display: "inline-block",
            animation: "pulse 2s infinite",
          }}
        />
        Sistema Online
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </header>
  );
}