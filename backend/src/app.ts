import express from 'express';
import cors from 'cors';
import './models/client';
import './models/invoice';
import invoiceRoutes from './routes/invoice.routes';
import processRoutes from './routes/process.routes';

const app: express.Application = express();

app.use(cors());
app.use(express.json());

app.use('/api', invoiceRoutes);
app.use('/api', processRoutes);

export default app;
