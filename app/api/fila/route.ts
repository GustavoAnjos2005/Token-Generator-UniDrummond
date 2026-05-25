import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Senha from "@/models/Senha";

// GET /api/fila → retorna a senha sendo chamada e as próximas na fila
export async function GET() {
  try {
    await connectDB();

    const [fila, atual] = await Promise.all([
      Senha.find({ status: "esperando" }).select("numero servico status _id").sort({ numero: 1 }).lean(),
      Senha.findOne({ status: "chamado" }).select("numero servico status _id").sort({ numero: -1 }).lean(),
    ]);

    return NextResponse.json({ fila, atual });
  } catch (err) {
    console.error("[GET /api/fila]", err);
    return NextResponse.json(
      { error: "Erro ao buscar a fila." },
      { status: 500 }
    );
  }
}