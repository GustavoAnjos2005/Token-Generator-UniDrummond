import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Senha from "@/models/Senha";

export async function POST() {
  try {
    await connectDB();

    // Update previous "chamado" to "atendido"
    await Senha.updateMany({ status: "chamado" }, { status: "atendido" });

    // Use findOneAndUpdate to prevent race conditions and bypass validation of old missing fields
    const senha = await Senha.findOneAndUpdate(
      { status: "esperando" },
      { $set: { status: "chamado" } },
      { sort: { numero: 1 }, new: true }
    );

    if (!senha) {
      return NextResponse.json({ error: "Sem fila" }, { status: 404 });
    }

    return NextResponse.json(senha);
  } catch (error: any) {
    console.error("[POST /api/atendimento]", error);
    return NextResponse.json(
      { error: "Erro interno no servidor", details: error.message },
      { status: 500 }
    );
  }
}