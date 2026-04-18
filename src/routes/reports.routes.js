import { Router } from 'express';
import { reportRealtimeController, courseDetailController } from '../controllers/reports.controller.js';

const router = Router();

router.get('/realtime', reportRealtimeController);
router.get('/course/:courseId', courseDetailController);

export default router;