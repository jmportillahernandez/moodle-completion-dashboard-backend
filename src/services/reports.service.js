import { pool, MOODLE_PREFIX } from '../config/db.js';
pending_rate: toPercent(pendingUsers, enrolledUsers)
    };
  });

if (filters.courseVisibility === 'active') {
    data = data.filter((item) => item.course_visible === 1);
}

if (filters.courseVisibility === 'hidden') {
    data = data.filter((item) => item.course_visible === 0);
}

if (filters.userStatus === 'active') {
    data = data.map((item) => ({
        ...item,
        enrolled_users: item.active_users,
        completion_rate: toPercent(item.completed_users, item.active_users),
        pending_rate: toPercent(item.pending_users, item.active_users)
    }));
}

if (filters.userStatus === 'deleted') {
    data = data.filter((item) => item.deleted_users > 0).map((item) => ({
        ...item,
        enrolled_users: item.deleted_users,
        completion_rate: 0,
        pending_rate: 100
    }));
}

if (filters.completionStatus === 'completed100') {
    data = data.filter((item) => item.completion_rate === 100);
}

if (filters.completionStatus === 'pending') {
    data = data.filter((item) => item.pending_users > 0);
}

if (filters.search) {
    const search = filters.search.toLowerCase();
    data = data.filter((item) =>
        item.course_name.toLowerCase().includes(search) ||
        item.course_shortname?.toLowerCase().includes(search)
    );
}

const totals = data.reduce(
    (acc, item) => {
        acc.courses += 1;
        acc.enrolled_users += item.enrolled_users;
        acc.completed_users += item.completed_users;
        acc.pending_users += item.pending_users;
        return acc;
    },
    { courses: 0, enrolled_users: 0, completed_users: 0, pending_users: 0 }
);

totals.completion_rate = toPercent(totals.completed_users, totals.enrolled_users);
totals.pending_rate = toPercent(totals.pending_users, totals.enrolled_users);

return { totals, rows: data };
}

export async function getCourseDetail(courseId) {
    const [rows] = await pool.query(buildCourseDetailQuery(), [courseId]);

    return rows.map((row) => ({
        user_id: row.user_id,
        full_name: row.full_name,
        email: row.email,
        deleted: toNumber(row.deleted),
        suspended: toNumber(row.suspended),
        completed: toNumber(row.completed),
        timeenrolled: row.timeenrolled,
        timestarted: row.timestarted,
        timecompleted: row.timecompleted
    }));
}