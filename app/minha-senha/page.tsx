"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function MinhaSenha() {
  const [dados, setDados] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function carregarDados() {
    try {
      const res = await fetch("/api/minha-senha");
      const data = await res.json();
      
      if (!data.senha) {
        // Se não tem senha ativa, volta para emitir
        router.push("/emitir-senha");
        return;
      }

      setDados(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarDados();
    const interval = setInterval(carregarDados, 5000); // Atualiza a cada 5 segundos
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}>
          <path d="M21 12a9 9 0 11-6.219-8.56"/>
        </svg>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!dados?.senha) return null; // Prevenção de piscar tela antes do redirect

  const { senha, posicao, tempoEstimado } = dados;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6", fontFamily: "'Segoe UI', system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      <Header titulo="Minha Senha" subtitulo="Acompanhe o seu atendimento" icon={
        <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>
      }/>

      <main style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 16px", width: "100%", flex: 1 }}>
        <div style={{ backgroundColor: "#ffffff", borderRadius: "16px", padding: "40px 24px", textAlign: "center", border: "1px solid #e5e7eb", boxShadow: "0 4px 16px rgba(0,0,0,0.06)", marginBottom: "24px" }}>
          <span style={{ display: "inline-block", backgroundColor: senha.servico === "INSS" ? "#eff6ff" : "#f0fdf4", color: senha.servico === "INSS" ? "#2563eb" : "#16a34a", border: `1px solid ${senha.servico === "INSS" ? "#bfdbfe" : "#bbf7d0"}`, borderRadius: "20px", padding: "4px 16px", fontSize: "13px", fontWeight: 700, marginBottom: "20px" }}>
            {senha.servico}
          </span>
          <p style={{ margin: "0 0 8px 0", fontSize: "14px", color: "#6b7280", fontWeight: 500 }}>Sua senha é</p>
          <p style={{ margin: 0, fontSize: "80px", fontWeight: 800, color: "#111827", lineHeight: 1, letterSpacing: "-2px" }}>
            {senha.numero}
          </p>
          <p style={{ margin: "16px 0 0", fontSize: "14px", fontWeight: 600, color: senha.status === "chamado" ? "#dc2626" : "#eab308" }}>
            Status: {senha.status === "chamado" ? "DIRIJA-SE AO ATENDIMENTO" : "Aguardando"}
          </p>
        </div>

        {senha.status === "esperando" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div style={{ backgroundColor: "#ffffff", borderRadius: "12px", padding: "20px", border: "1px solid #e5e7eb", textAlign: "center" }}>
              <p style={{ margin: "0 0 4px 0", fontSize: "12px", color: "#6b7280", fontWeight: 600, textTransform: "uppercase" }}>Sua posição na fila</p>
              <p style={{ margin: 0, fontSize: "32px", fontWeight: 800, color: "#111827" }}>{posicao}º</p>
            </div>
            <div style={{ backgroundColor: "#ffffff", borderRadius: "12px", padding: "20px", border: "1px solid #e5e7eb", textAlign: "center" }}>
              <p style={{ margin: "0 0 4px 0", fontSize: "12px", color: "#6b7280", fontWeight: 600, textTransform: "uppercase" }}>Tempo estimado</p>
              <p style={{ margin: 0, fontSize: "32px", fontWeight: 800, color: "#111827" }}>~{tempoEstimado}m</p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
