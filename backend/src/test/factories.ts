import { Types } from 'mongoose';
import { InvoiceStatus } from '../models/invoice';

export function buildClient(overrides?: Record<string, unknown>) {
  return {
    name: 'Test Client',
    email: 'test@example.com',
    ...overrides,
  };
}

export function buildInvoice(overrides?: Record<string, unknown>) {
  return {
    clientId: new Types.ObjectId(),
    amount: 1000,
    dueDate: new Date(),
    status: 'pagada' as InvoiceStatus,
    ...overrides,
  };
}
