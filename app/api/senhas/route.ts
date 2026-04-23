import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Senha from "@/models/Senha";

// POST /api/senhas → emite uma nova senha
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { servico } = body;

    if (!servico || typeof servico !== "string" || servico.trim() === "") {
      return NextResponse.json(
        { error: "Campo 'servico' é obrigatório." },
        { status: 400 }
      );
    }

    // Busca o maior número da coleção inteira (não apenas "esperando")
    // para garantir que o número seja sempre crescente e único
    const ultima = await Senha.findOne().sort({ numero: -1 }).lean();
    const proximoNumero = ultima ? ultima.numero + 1 : 1;

    const novaSenha = await Senha.create({
      numero: proximoNumero,
      servico: servico.trim(),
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

// GET /api/senhas → lista todas as senhas
export async function GET() {
  try {
    await connectDB();

    const senhas = await Senha.find().sort({ numero: 1 }).lean();

    return NextResponse.json(senhas);
  } catch (err) {
    console.error("[GET /api/senhas]", err);
    return NextResponse.json(
      { error: "Erro ao buscar senhas." },
      { status: 500 }
    );
  }
}

// DELETE /api/senhas → reseta toda a fila
export async function DELETE() {
  try {
    await connectDB();

    await Senha.deleteMany({});

    return NextResponse.json({ message: "Fila resetada com sucesso." });
  } catch (err) {
    console.error("[DELETE /api/senhas]", err);
    return NextResponse.json(
      { error: "Erro ao resetar a fila." },
      { status: 500 }
    );
  }
}