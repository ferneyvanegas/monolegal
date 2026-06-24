import { Router } from 'express';
import { getAllInvoices, getSummary } from '../controllers/invoice.controller';

const router: Router = Router();

router.get('/invoices', getAllInvoices);
router.get('/summary', getSummary);

export default router;
