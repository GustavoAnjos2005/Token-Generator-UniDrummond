"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Função Haversine no frontend para feedback imediato
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function EmitirSenha() {
  const [carregando, setCarregando] = useState<string | null>(null);
  const [errorLocalizacao, setErrorLocalizacao] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [verificandoLocal, setVerificandoLocal] = useState(true);
  const router = useRouter();

  // Coordenadas base
  const targetLat = -23.50799;
  const targetLng = -46.49553;

  useEffect(() => {
    if (!navigator.geolocation) {
      setErrorLocalizacao("Geolocalização não é suportada pelo seu navegador.");
      setVerificandoLocal(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const userLat = pos.coords.latitude;
        const userLng = pos.coords.longitude;
        const distance = getDistance(targetLat, targetLng, userLat, userLng);
        
        if (distance > 3) { // 3 km
          setErrorLocalizacao("Você precisa estar num raio de 3km do local de atendimento para emitir uma senha.");
        } else {
          setCoords({ lat: userLat, lng: userLng });
        }
        setVerificandoLocal(false);
      },
      (err) => {
        setErrorLocalizacao("Não foi possível obter sua localização. Permita o acesso ao GPS para emitir uma senha.");
        setVerificandoLocal(false);
      },
      { enableHighAccuracy: true }
    );
  }, []);

  async function emitir(servico: string) {
    if (!coords) return;
    
    setCarregando(servico);
    setErrorLocalizacao(null);

    try {
      const res = await fetch("/api/senhas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          servico,
          latitude: coords.lat,
          longitude: coords.lng
        }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        setErrorLocalizacao(data.error || "Erro ao emitir senha.");
        setCarregando(null);
        return;
      }

      // Redireciona para acompanhamento individual
      router.push("/minha-senha");
    } catch (err) {
      setErrorLocalizacao("Erro de conexão ao emitir senha.");
      setCarregando(null);
    }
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

  const iconHeader = (
    <>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="12" y1="18" x2="12" y2="12"/>
      <line x1="9" y1="15" x2="15" y2="15"/>
    </>
  );

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6", fontFamily: "'Segoe UI', system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
      <Header titulo="Emitir Senha" subtitulo="Selecione o serviço desejado" icon={iconHeader} />

      <main style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 16px", width: "100%", flex: 1 }}>
        {verificandoLocal ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" style={{ animation: "spin 1s linear infinite", margin: "0 auto 16px" }}>
              <path d="M21 12a9 9 0 11-6.219-8.56"/>
            </svg>
            <p style={{ color: "#6b7280" }}>Verificando sua localização...</p>
          </div>
        ) : (
          <>
            {errorLocalizacao && (
              <div style={{ backgroundColor: "#fef2f2", border: "1px solid #f87171", borderRadius: "12px", padding: "16px", marginBottom: "24px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <p style={{ margin: 0, fontSize: "14px", color: "#991b1b", lineHeight: "1.5" }}>{errorLocalizacao}</p>
              </div>
            )}

            <p style={{ margin: "0 0 12px 0", fontSize: "13px", fontWeight: 600, color: "#6b7280", textTransform: "uppercase", letterSpacing: "1px" }}>
              Serviços disponíveis
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {servicos.map((s) => (
                <button
                  key={s.id}
                  onClick={() => emitir(s.id)}
                  disabled={carregando !== null || coords === null}
                  style={{
                    backgroundColor: "#ffffff",
                    border: `2px solid ${carregando === s.id ? s.cor : "#e5e7eb"}`,
                    borderRadius: "16px",
                    padding: "20px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    cursor: (carregando !== null || coords === null) ? "not-allowed" : "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                    opacity: (carregando !== null && carregando !== s.id) || coords === null ? 0.5 : 1,
                    width: "100%",
                  }}
                >
                  <div style={{ width: "52px", height: "52px", borderRadius: "14px", backgroundColor: s.corClara, border: `1px solid ${s.corBorda}`, display: "flex", alignItems: "center", justifyContent: "center", color: s.cor, flexShrink: 0 }}>
                    {carregando === s.id ? (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={s.cor} strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>
                    ) : (
                      s.icon
                    )}
                  </div>

                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#111827" }}>{s.label}</p>
                    <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#6b7280" }}>{s.descricao}</p>
                  </div>

                  <div style={{ backgroundColor: s.cor, color: "#ffffff", borderRadius: "10px", padding: "8px 18px", fontSize: "13px", fontWeight: 700, flexShrink: 0 }}>
                    {carregando === s.id ? "Emitindo..." : "Emitir senha"}
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </main>

      <Footer />

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}