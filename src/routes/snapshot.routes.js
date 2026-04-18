import { Router } from 'express';
import {
    initSnapshotController,
    refreshSnapshotController,
    latestSnapshotController
} from '../controllers/snapshot.controller.js';

const router = Router();

router.post('/init', initSnapshotController);
router.post('/refresh', refreshSnapshotController);
router.get('/latest', latestSnapshotController);

export default router;