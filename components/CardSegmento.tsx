import ButtonLink from "./ButtonLink";

// Mapa de cores do ícone por variante
const iconStyles: Record<string, { bg: string; stroke: string }> = {
  green:  { bg: "#dcfce7", stroke: "#16a34a" },
  blue:   { bg: "#dbeafe", stroke: "#2563eb" },
  red:    { bg: "#fee2e2", stroke: "#dc2626" },
  yellow: { bg: "#fef9c3", stroke: "#a16207" },
  gray:   { bg: "#f3f4f6", stroke: "#6b7280" },
  navy:   { bg: "#dbeafe", stroke: "#1e3a8a" },
};

// Mapa de bordas destacadas por variante
const borderStyles: Record<string, { border: string; boxShadow: string }> = {
  green:  { border: "2px solid #16a34a", boxShadow: "0 2px 12px rgba(22,163,74,0.12)" },
  blue:   { border: "2px solid #2563eb", boxShadow: "0 2px 12px rgba(37,99,235,0.12)" },
  red:    { border: "2px solid #dc2626", boxShadow: "0 2px 12px rgba(220,38,38,0.12)" },
  yellow: { border: "2px solid #eab308", boxShadow: "0 2px 12px rgba(234,179,8,0.12)" },
  gray:   { border: "1px solid #e5e7eb", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" },
  navy:   { border: "2px solid #1e3a8a", boxShadow: "0 2px 12px rgba(30,58,138,0.12)" },
};

interface CardSegmentoProps {
  href: string;
  titulo: string;
  descricao: string;
  buttonLabel: string;
  variant?: keyof typeof iconStyles;
  icon: React.ReactNode; // SVG path(s) passados como children do svg
}

export default function CardSegmento({
  href,
  titulo,
  descricao,
  buttonLabel,
  variant = "blue",
  icon,
}: CardSegmentoProps) {
  const iconStyle = iconStyles[variant] ?? iconStyles.blue;
  const borderStyle = borderStyles[variant] ?? borderStyles.blue;

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        cursor: "pointer",
        transition: "box-shadow 0.2s",
        ...borderStyle,
      }}
    >
      {/* Lado esquerdo: ícone + textos */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        {/* Ícone circular */}
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            backgroundColor: iconStyle.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke={iconStyle.stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {icon}
          </svg>
        </div>

        {/* Título e descrição */}
        <div>
          <p
            style={{
              margin: 0,
              fontSize: "17px",
              fontWeight: 700,
              color: "#111827",
              lineHeight: 1,
            }}
          >
            {titulo}
          </p>
          <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#6b7280" }}>
            {descricao}
          </p>
        </div>
      </div>

      {/* Lado direito: botão */}
      <ButtonLink href={href} label={buttonLabel} variant={variant} />
    </div>
  );
}