import { Invoice, InvoiceStatus } from '../models/invoice';
import { sendStatusNotification } from './email.service';

export interface ProcessResult {
  invoiceId: string;
  oldStatus: InvoiceStatus;
  newStatus: InvoiceStatus;
  success: boolean;
}

const STATUS_TRANSITION: Record<InvoiceStatus, InvoiceStatus | null> = {
  primerrecordatorio: 'segundorecordatorio',
  segundorecordatorio: 'desactivado',
  desactivado: null,
  pagada: null,
};

export const PROCESABLE_STATUSES: InvoiceStatus[] = ['primerrecordatorio', 'segundorecordatorio'];

export async function processInvoice(invoiceId: string): Promise<ProcessResult> {
  const invoice = await Invoice.findById(invoiceId).populate('clientId');
  if (!invoice) {
    throw new Error(`Invoice not found: ${invoiceId}`);
  }

  const currentStatus = invoice.status as InvoiceStatus;
  const nextStatus = STATUS_TRANSITION[currentStatus];

  if (!nextStatus) {
    throw new Error(`Invoice ${invoiceId} is not procesable (status: ${currentStatus})`);
  }

  const client = invoice.clientId as unknown as { name: string; email: string };

  await sendStatusNotification(client.email, client.name, invoiceId, currentStatus);

  invoice.status = nextStatus;
  await invoice.save();

  return {
    invoiceId,
    oldStatus: currentStatus,
    newStatus: nextStatus,
    success: true,
  };
}

export async function processAllInvoices(): Promise<ProcessResult[]> {
  const invoices = await Invoice.find({ status: { $in: PROCESABLE_STATUSES } });

  const results: ProcessResult[] = [];
  for (const invoice of invoices) {
    try {
      const result = await processInvoice(invoice._id.toString());
      results.push(result);
    } catch (error) {
      results.push({
        invoiceId: invoice._id.toString(),
        oldStatus: invoice.status as InvoiceStatus,
        newStatus: invoice.status as InvoiceStatus,
        success: false,
      });
    }
  }

  return results;
}
