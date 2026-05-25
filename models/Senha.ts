import mongoose, { Document, Model } from "mongoose";

export type StatusSenha = "esperando" | "chamado" | "atendido";

export interface ISenha extends Document {
  numero: number;
  servico: string;
  status: StatusSenha;
  userId: string;
  criadoEm: Date;
}

const SenhaSchema = new mongoose.Schema<ISenha>(
  {
    numero: {
      type: Number,
      required: true,
    },
    servico: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["esperando", "chamado", "atendido"] as StatusSenha[],
      default: "esperando",
    },
    userId: {
      type: String,
      required: true,
    },
    criadoEm: {
      type: Date,
      default: Date.now,
    },
  }
);

// Índices definidos fora das opções do Schema
SenhaSchema.index({ numero: -1 });
SenhaSchema.index({ status: 1, numero: 1 });
SenhaSchema.index({ userId: 1 });

const Senha: Model<ISenha> =
  mongoose.models.Senha ?? mongoose.model<ISenha>("Senha", SenhaSchema);

export default Senha;