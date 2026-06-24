import app from './app';
import { connectDatabase } from './config/database';
import { startInvoiceCronJob } from './jobs/invoice-cron.job';

const PORT = process.env.PORT || 3000;

connectDatabase()
  .then(() => {
    startInvoiceCronJob();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
