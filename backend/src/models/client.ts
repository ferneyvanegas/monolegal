import { Schema, model, Document } from 'mongoose';

export interface IClient extends Document {
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const clientSchema = new Schema<IClient>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export const Client = model<IClient>('Client', clientSchema);
