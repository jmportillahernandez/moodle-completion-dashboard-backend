CREATE TABLE IF NOT EXISTS reporting_course_completion_snapshot (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    snapshot_date DATETIME NOT NULL,
    course_id BIGINT NOT NULL,
    course_name VARCHAR(255) NOT NULL,
    course_shortname VARCHAR(255) NULL,
    course_visible TINYINT(1) NOT NULL DEFAULT 1,
    enrolled_users INT NOT NULL DEFAULT 0,
    active_users INT NOT NULL DEFAULT 0,
    deleted_users INT NOT NULL DEFAULT 0,
    suspended_users INT NOT NULL DEFAULT 0,
    completed_users INT NOT NULL DEFAULT 0,
    pending_users INT NOT NULL DEFAULT 0,
    completion_rate DECIMAL(6,2) NOT NULL DEFAULT 0.00,
    pending_rate DECIMAL(6,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_snapshot_date (snapshot_date),
    INDEX idx_course_id (course_id)
);