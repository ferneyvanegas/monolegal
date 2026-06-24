import express from 'express';
import { connectDatabase } from './config/database';

const app: express.Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });

export default app;
