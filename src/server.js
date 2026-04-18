import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import reportsRoutes from './routes/reports.routes.js';
import snapshotRoutes from './routes/snapshot.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'Moodle Course Completion Dashboard API',
        status: 'ok'
    });
});

app.use('/api/reports', reportsRoutes);
app.use('/api/snapshots', snapshotRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});