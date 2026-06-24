import { Client } from '../models/client';
import { Invoice } from '../models/invoice';
import { buildClient, buildInvoice } from './factories';

export async function createTestClient(data?: Record<string, unknown>) {
  const clientData = buildClient(data);
  return Client.create(clientData);
}

export async function createTestInvoice(data?: Record<string, unknown>) {
  const invoiceData = buildInvoice(data);
  return Invoice.create(invoiceData);
}
