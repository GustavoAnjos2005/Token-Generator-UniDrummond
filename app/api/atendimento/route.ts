import { connectDB } from "@/lib/mongodb";
import Senha from "@/models/Senha";

export async function POST() {
  await connectDB();

  const senha = await Senha.findOne({ status: "esperando" }).sort({ numero: 1 });

  if (!senha) {
    return Response.json({ error: "Sem fila" });
  }

  senha.status = "chamado";
  await senha.save();

  return Response.json(senha);
}