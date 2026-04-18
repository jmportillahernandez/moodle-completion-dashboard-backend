SELECT
    c.id AS course_id,
    c.fullname AS course_name,
    c.shortname AS course_shortname,
    c.visible AS course_visible,
    COUNT(DISTINCT ue.userid) AS enrolled_users,
    COUNT(DISTINCT CASE WHEN u.deleted = 0 THEN ue.userid END) AS active_users,
    COUNT(DISTINCT CASE WHEN u.deleted = 1 THEN ue.userid END) AS deleted_users,
    COUNT(DISTINCT CASE WHEN u.deleted = 0 AND u.suspended = 1 THEN ue.userid END) AS suspended_users,
    COUNT(DISTINCT CASE WHEN cc.timecompleted IS NOT NULL THEN ue.userid END) AS completed_users,
    COUNT(DISTINCT CASE WHEN cc.timecompleted IS NULL THEN ue.userid END) AS pending_users
FROM mdl_course c
JOIN mdl_enrol e ON e.courseid = c.id
JOIN mdl_user_enrolments ue ON ue.enrolid = e.id
JOIN mdl_user u ON u.id = ue.userid
LEFT JOIN mdl_course_completions cc ON cc.course = c.id AND cc.userid = u.id
GROUP BY c.id, c.fullname, c.shortname, c.visible
ORDER BY c.fullname ASC;