import { Router } from 'express';
import { runProcess } from '../controllers/process.controller';

const router: Router = Router();

router.post('/process', runProcess);

export default router;
