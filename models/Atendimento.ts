import mongoose, { Document, Model } from "mongoose";

export interface IAtendimento extends Document {
  senhaId: mongoose.Types.ObjectId;
  iniciadoEm: Date;
  finalizadoEm?: Date;
}

const AtendimentoSchema = new mongoose.Schema<IAtendimento>({
  senhaId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Senha",
    required: true,
  },
  iniciadoEm: {
    type: Date,
    default: Date.now,
  },
  finalizadoEm: {
    type: Date,
  },
});

const Atendimento: Model<IAtendimento> =
  mongoose.models.Atendimento ??
  mongoose.model<IAtendimento>("Atendimento", AtendimentoSchema);

export default Atendimento;