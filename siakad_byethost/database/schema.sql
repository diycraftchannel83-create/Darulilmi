CREATE TABLE IF NOT EXISTS siakad_state (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  payload LONGTEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS siakad_sessions (
  token_hash CHAR(64) NOT NULL PRIMARY KEY,
  user_id VARCHAR(100) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO siakad_state (id, payload) VALUES
(1, '{"campusCode":"STIT_DARUL_ILMI","adminClaimed":false,"tahunAkademikAktif":"2026/2027 Ganjil","users":[],"lecturers":[],"students":[],"pmbApplications":[],"libraryResources":[],"prodiList":[],"classes":[],"courses":[],"krs":[],"grades":[],"payments":[],"articles":[],"notifications":[]}');
