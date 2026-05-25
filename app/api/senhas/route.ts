import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Senha from "@/models/Senha";

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Raio da Terra em km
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

// POST /api/senhas → emite uma nova senha
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const userId = req.cookies.get("userId")?.value;
    if (!userId) {
      return NextResponse.json({ error: "Usuário não identificado" }, { status: 401 });
    }

    const body = await req.json();
    const { servico, latitude, longitude } = body;

    if (!servico || typeof servico !== "string" || servico.trim() === "") {
      return NextResponse.json({ error: "Campo 'servico' é obrigatório." }, { status: 400 });
    }

    // Validação de Geolocalização
    if (!latitude || !longitude) {
      return NextResponse.json({ error: "Geolocalização é obrigatória." }, { status: 400 });
    }

    const targetLat = -23.50799;
    const targetLng = -46.49553;

    const distance = getDistance(targetLat, targetLng, parseFloat(latitude), parseFloat(longitude));
    if (distance > 3) { // 3 km
      return NextResponse.json(
        { error: "Você precisa estar próximo ao local de atendimento (raio de 3km) para emitir uma senha." },
        { status: 403 }
      );
    }

    // Regra Anti-spam
    const senhaAtiva = await Senha.findOne({ userId, status: "esperando" }).lean();
    if (senhaAtiva) {
      return NextResponse.json(
        { error: "Você já possui uma senha na fila. Aguarde o atendimento." },
        { status: 409 }
      );
    }

    // Busca o maior número da coleção inteira
    const ultima = await Senha.findOne().sort({ numero: -1 }).lean();
    const proximoNumero = ultima ? ultima.numero + 1 : 1;

    const novaSenha = await Senha.create({
      numero: proximoNumero,
      servico: servico.trim(),
      userId,
    });

    return NextResponse.json(novaSenha, { status: 201 });
  } catch (err) {
    console.error("[POST /api/senhas]", err);
    return NextResponse.json(
      { error: "Erro ao emitir senha." },
      { status: 500 }
    );
  }
}

// GET /api/senhas → lista todas as senhas (para admin)
export async function GET() {
  try {
    await connectDB();
    const senhas = await Senha.find().sort({ numero: 1 }).lean();
    return NextResponse.json(senhas);
  } catch (err) {
    console.error("[GET /api/senhas]", err);
    return NextResponse.json({ error: "Erro ao buscar senhas." }, { status: 500 });
  }
}

// DELETE /api/senhas → reseta toda a fila (para admin)
export async function DELETE() {
  try {
    await connectDB();
    await Senha.deleteMany({});
    return NextResponse.json({ message: "Fila resetada com sucesso." });
  } catch (err) {
    console.error("[DELETE /api/senhas]", err);
    return NextResponse.json({ error: "Erro ao resetar a fila." }, { status: 500 });
  }
}