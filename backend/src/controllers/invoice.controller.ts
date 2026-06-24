import { Request, Response } from 'express';
import { Invoice } from '../models/invoice';

export async function getAllInvoices(req: Request, res: Response): Promise<void> {
  try {
    const invoices = await Invoice.find().populate('clientId');
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching invoices', error });
  }
}

export async function getSummary(req: Request, res: Response): Promise<void> {
  try {
    const summary = await Invoice.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching summary', error });
  }
}
