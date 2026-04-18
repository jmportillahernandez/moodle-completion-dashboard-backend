import { createSnapshotTable, refreshSnapshot, getLatestSnapshot } from '../services/snapshot.service.js';

export async function initSnapshotController(req, res) {
    try {
        await createSnapshotTable();
        res.json({ message: 'Snapshot table ready' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating snapshot table' });
    }
}

export async function refreshSnapshotController(req, res) {
    try {
        const result = await refreshSnapshot();
        res.json({ message: 'Snapshot refreshed successfully', ...result });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error refreshing snapshot' });
    }
}

export async function latestSnapshotController(req, res) {
    try {
        const data = await getLatestSnapshot();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error getting latest snapshot' });
    }
}