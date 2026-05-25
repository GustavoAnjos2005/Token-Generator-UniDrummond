import mongoose, { Document, Model } from "mongoose";

export interface IAdminSession extends Document {
  token: string;
  createdAt: Date;
}

const AdminSessionSchema = new mongoose.Schema<IAdminSession>({
  token: {
    type: String,
    required: true,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: '24h', // Token expires automatically after 24 hours
  },
});

const AdminSession: Model<IAdminSession> =
  mongoose.models.AdminSession ??
  mongoose.model<IAdminSession>("AdminSession", AdminSessionSchema);

export default AdminSession;
