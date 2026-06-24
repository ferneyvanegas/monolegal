import { Request, Response } from 'express';
import { processAllInvoices } from '../services/invoice-process.service';

export async function runProcess(req: Request, res: Response): Promise<void> {
  try {
    const results = await processAllInvoices();
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Error running process', error });
  }
}
