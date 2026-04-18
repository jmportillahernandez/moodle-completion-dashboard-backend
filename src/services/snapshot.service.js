import { pool } from '../config/db.js';
const snapshotDate = new Date();

const values = report.rows.map((row) => [
    snapshotDate,
    row.course_id,
    row.course_name,
    row.course_shortname,
    row.course_visible,
    row.enrolled_users,
    row.active_users,
    row.deleted_users,
    row.suspended_users,
    row.completed_users,
    row.pending_users,
    row.completion_rate,
    row.pending_rate
]);

if (!values.length) {
    return { inserted: 0, snapshotDate };
}

const sql = `
    INSERT INTO reporting_course_completion_snapshot (
      snapshot_date,
      course_id,
      course_name,
      course_shortname,
      course_visible,
      enrolled_users,
      active_users,
      deleted_users,
      suspended_users,
      completed_users,
      pending_users,
      completion_rate,
      pending_rate
    ) VALUES ?
  `;

await pool.query(sql, [values]);

return {
    inserted: values.length,
    snapshotDate
};
}

export async function getLatestSnapshot() {
    const [dates] = await pool.query(`
    SELECT MAX(snapshot_date) AS latest_snapshot
    FROM reporting_course_completion_snapshot
  `);

    const latestSnapshot = dates[0]?.latest_snapshot;

    if (!latestSnapshot) {
        return { totals: null, rows: [], latestSnapshot: null };
    }

    const [rows] = await pool.query(
        `SELECT * FROM reporting_course_completion_snapshot WHERE snapshot_date = ? ORDER BY course_name ASC`,
        [latestSnapshot]
    );

    const totals = rows.reduce(
        (acc, item) => {
            acc.courses += 1;
            acc.enrolled_users += Number(item.enrolled_users || 0);
            acc.completed_users += Number(item.completed_users || 0);
            acc.pending_users += Number(item.pending_users || 0);
            return acc;
        },
        { courses: 0, enrolled_users: 0, completed_users: 0, pending_users: 0 }
    );

    totals.completion_rate = totals.enrolled_users
        ? Number(((totals.completed_users / totals.enrolled_users) * 100).toFixed(2))
        : 0;

    totals.pending_rate = totals.enrolled_users
        ? Number(((totals.pending_users / totals.enrolled_users) * 100).toFixed(2))
        : 0;

    return { totals, rows, latestSnapshot };
}