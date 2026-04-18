import { getRealtimeReport, getCourseDetail } from '../services/reports.service.js';

export async function reportRealtimeController(req, res) {
    try {
        const data = await getRealtimeReport({
            courseVisibility: req.query.courseVisibility || 'all',
            userStatus: req.query.userStatus || 'all',
            completionStatus: req.query.completionStatus || 'all',
            search: req.query.search || ''
        });

        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error generating realtime report' });
    }
}

export async function courseDetailController(req, res) {
    try {
        const courseId = Number(req.params.courseId);
        const data = await getCourseDetail(courseId);
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error getting course detail' });
    }
}