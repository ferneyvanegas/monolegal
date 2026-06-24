import { Schema, model, Document, Types } from 'mongoose';

export type InvoiceStatus = 'primerrecordatorio' | 'segundorecordatorio' | 'desactivado' | 'pagada';

export interface IInvoice extends Document {
  clientId: Types.ObjectId;
  amount: number;
  dueDate: Date;
  status: InvoiceStatus;
  createdAt: Date;
  updatedAt: Date;
}

const invoiceSchema = new Schema<IInvoice>(
  {
    clientId: { type: Schema.Types.ObjectId, ref: 'Client', required: true },
    amount: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['primerrecordatorio', 'segundorecordatorio', 'desactivado', 'pagada'],
      default: 'pagada',
    },
  },
  { timestamps: true }
);

export const Invoice = model<IInvoice>('Invoice', invoiceSchema);
