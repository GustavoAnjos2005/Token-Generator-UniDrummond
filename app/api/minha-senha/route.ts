import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Senha from "@/models/Senha";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const userId = req.cookies.get("userId")?.value;
    if (!userId) {
      return NextResponse.json({ error: "Usuário não identificado" }, { status: 401 });
    }

    // Busca a senha atual ativa do usuário (status "esperando" ou "chamado")
    const senhaUsuario = await Senha.findOne({
      userId,
      status: { $in: ["esperando", "chamado"] }
    }).lean();

    if (!senhaUsuario) {
      return NextResponse.json({ senha: null });
    }

    // Calcular quantas senhas estão na frente (apenas status "esperando" e número menor)
    let posicao = 0;
    if (senhaUsuario.status === "esperando") {
      posicao = await Senha.countDocuments({
        status: "esperando",
        numero: { $lt: senhaUsuario.numero }
      });
    }

    // Tempo estimado (ex: 5 minutos por pessoa na frente)
    const tempoEstimadoMinutos = posicao * 5;

    return NextResponse.json({
      senha: senhaUsuario,
      posicao: posicao + 1, // Posição 1 significa que é o próximo
      tempoEstimado: tempoEstimadoMinutos,
    });
  } catch (err) {
    console.error("[GET /api/minha-senha]", err);
    return NextResponse.json(
      { error: "Erro ao buscar informações da senha." },
      { status: 500 }
    );
  }
}
