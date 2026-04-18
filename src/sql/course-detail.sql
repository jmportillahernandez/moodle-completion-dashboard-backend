SELECT
    u.id AS user_id,
    CONCAT(u.firstname, ' ', u.lastname) AS full_name,
    u.email,
    u.deleted,
    u.suspended,
    CASE WHEN cc.timecompleted IS NOT NULL THEN 1 ELSE 0 END AS completed,
    cc.timeenrolled,
    cc.timestarted,
    cc.timecompleted
FROM mdl_course c
JOIN mdl_enrol e ON e.courseid = c.id
JOIN mdl_user_enrolments ue ON ue.enrolid = e.id
JOIN mdl_user u ON u.id = ue.userid
LEFT JOIN mdl_course_completions cc ON cc.course = c.id AND cc.userid = u.id
WHERE c.id = ?
ORDER BY full_name ASC;