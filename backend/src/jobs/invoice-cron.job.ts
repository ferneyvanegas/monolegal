import cron from 'node-cron';
import { processAllInvoices } from '../services/invoice-process.service';

const CRON_SCHEDULE = process.env.CRON_SCHEDULE || '*/30 * * * *';

export function startInvoiceCronJob(): void {
  const isValid = cron.validate(CRON_SCHEDULE);
  if (!isValid) {
    console.warn(`Invalid CRON_SCHEDULE "${CRON_SCHEDULE}", using default */30 * * * *`);
  }

  cron.schedule(
    isValid ? CRON_SCHEDULE : '*/30 * * * *',
    async () => {
      console.log('[Cron] Starting invoice process...');
      try {
        const results = await processAllInvoices();
        console.log(`[Cron] Process completed: ${results.length} invoices processed`);
      } catch (error) {
        console.error('[Cron] Process failed:', error);
      }
    },
  );

  console.log(`[Cron] Invoice job scheduled with: ${isValid ? CRON_SCHEDULE : '*/30 * * * *'}`);
}
