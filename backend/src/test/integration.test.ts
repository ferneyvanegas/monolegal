import { describe, it, expect } from 'vitest';
import { createTestClient, createTestInvoice } from './helpers';
import { processAllInvoices } from '../services/invoice-process.service';
import { Invoice } from '../models/invoice';

describe('Invoice Process Integration', () => {
  it('should process invoices and update statuses correctly', async () => {
    const client = await createTestClient();

    const primerRecordatorio = await createTestInvoice({
      clientId: client._id,
      status: 'primerrecordatorio',
    });
    const segundoRecordatorio = await createTestInvoice({
      clientId: client._id,
      status: 'segundorecordatorio',
    });
    await createTestInvoice({ clientId: client._id, status: 'pagada' });

    const results = await processAllInvoices();

    expect(results).toHaveLength(2);

    const updatedPrimer = await Invoice.findById(primerRecordatorio._id);
    expect(updatedPrimer!.status).toBe('segundorecordatorio');

    const updatedSegundo = await Invoice.findById(segundoRecordatorio._id);
    expect(updatedSegundo!.status).toBe('desactivado');
  });

  it('should return empty array when no procesable invoices exist', async () => {
    const client = await createTestClient();
    await createTestInvoice({ clientId: client._id, status: 'pagada' });
    await createTestInvoice({ clientId: client._id, status: 'desactivado' });

    const results = await processAllInvoices();

    expect(results).toEqual([]);
  });

  it('should continue processing remaining invoices if one fails', async () => {
    const client = await createTestClient();

    await createTestInvoice({
      clientId: client._id,
      status: 'primerrecordatorio',
    });
    await createTestInvoice({
      clientId: new (await import('mongoose')).Types.ObjectId(),
      status: 'segundorecordatorio',
    });

    const results = await processAllInvoices();

    expect(results.length).toBeGreaterThan(0);
    const successful = results.filter((r) => r.success);
    expect(successful.length).toBeGreaterThanOrEqual(1);
  });
});
