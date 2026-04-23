import Link from "next/link";

// Mapa de variantes de cor disponíveis
const variants: Record<string, { backgroundColor: string }> = {
  green:  { backgroundColor: "#16a34a" }, // ações positivas (Emitir Senha)
  blue:   { backgroundColor: "#2563eb" }, // ações principais (Acompanhar)
  red:    { backgroundColor: "#dc2626" }, // atenção / chamar senha
  yellow: { backgroundColor: "#eab308" }, // aviso / vez próxima
  gray:   { backgroundColor: "#6b7280" }, // acesso restrito / secundário
  navy:   { backgroundColor: "#1e3a8a" }, // institucional
};

interface ButtonLinkProps {
  href: string;
  label: string;
  variant?: keyof typeof variants;
}

export default function ButtonLink({
  href,
  label,
  variant = "blue",
}: ButtonLinkProps) {
  const style = variants[variant] ?? variants.blue;

  return (
    <Link href={href} style={{ textDecoration: "none" }}>
      <span
        style={{
          ...style,
          color: "#ffffff",
          fontSize: "11px",
          fontWeight: 700,
          padding: "4px 14px",
          borderRadius: "20px",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          display: "inline-block",
          cursor: "pointer",
        }}
      >
        {label} →
      </span>
    </Link>
  );
}