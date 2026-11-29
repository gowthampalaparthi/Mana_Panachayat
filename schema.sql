-- ==============================================================================
-- OUR VILLAGE PANCHAYAT (మా గ్రామ పంచాయతీ) - DATABASE SCHEMA & STARTER DATA
-- Government of Andhra Pradesh • Department of Panchayati Raj & Rural Development
-- Parchuru Mandal, Bapatla District
-- Target Database: village_panchayat_db (MySQL / MariaDB)
-- Character Set: utf8mb4 / utf8mb4_unicode_ci (Full Telugu & English Support)
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS `village_panchayat_db`
  DEFAULT CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci;

USE `village_panchayat_db`;

-- Disable foreign key checks during setup
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------------------------------
-- 1. ACCOUNTS & RBAC (Citizen, Ward Member, Sarpanch / President, Administrator)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `accounts`;
CREATE TABLE `accounts` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `role` ENUM('citizen', 'ward_member', 'president', 'admin') NOT NULL DEFAULT 'citizen',
  `role_label` VARCHAR(150) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `name_te` VARCHAR(150) DEFAULT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `auth_provider` VARCHAR(50) NOT NULL DEFAULT 'password',
  `village` VARCHAR(100) NOT NULL DEFAULT 'Parchuru (Headquarters)',
  `mandal` VARCHAR(100) NOT NULL DEFAULT 'Parchuru',
  `district` VARCHAR(100) NOT NULL DEFAULT 'Bapatla',
  `ward` VARCHAR(100) DEFAULT NULL,
  `phone` VARCHAR(25) NOT NULL,
  `address` TEXT DEFAULT NULL,
  `contact_preference` ENUM('in_app', 'whatsapp', 'call', 'sms', 'email') NOT NULL DEFAULT 'in_app',
  `email_verified` TINYINT(1) NOT NULL DEFAULT 1,
  `verification_code` VARCHAR(50) DEFAULT NULL,
  `approval_status` ENUM('approved', 'pending_approval', 'rejected') NOT NULL DEFAULT 'approved',
  `approval_remarks` TEXT DEFAULT NULL,
  `approved_by` VARCHAR(150) DEFAULT NULL,
  `designation_proof` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_login_at` DATETIME DEFAULT NULL,
  INDEX `idx_role` (`role`),
  INDEX `idx_email` (`email`),
  INDEX `idx_approval` (`approval_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 2. OFFICIAL LEADERSHIP & WARD MEMBER PROFILES
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `official_profiles`;
CREATE TABLE `official_profiles` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `role` VARCHAR(150) NOT NULL,
  `role_category` ENUM('president', 'admin', 'ward_member', 'staff') NOT NULL,
  `village` VARCHAR(100) NOT NULL DEFAULT 'Parchuru (Headquarters)',
  `mandal` VARCHAR(100) NOT NULL DEFAULT 'Parchuru',
  `district` VARCHAR(100) NOT NULL DEFAULT 'Bapatla',
  `ward` VARCHAR(100) NOT NULL,
  `bio` TEXT DEFAULT NULL,
  `education` VARCHAR(255) DEFAULT NULL,
  `employment` VARCHAR(255) DEFAULT NULL,
  `experience` TEXT DEFAULT NULL,
  `address` TEXT DEFAULT NULL,
  `office_location` VARCHAR(255) DEFAULT NULL,
  `office_phone` VARCHAR(50) DEFAULT NULL,
  `office_email` VARCHAR(150) DEFAULT NULL,
  `office_hours` VARCHAR(150) DEFAULT NULL,
  `photo` TEXT DEFAULT NULL,
  `show_education` TINYINT(1) NOT NULL DEFAULT 1,
  `show_employment` TINYINT(1) NOT NULL DEFAULT 1,
  `show_experience` TINYINT(1) NOT NULL DEFAULT 1,
  `show_address` TINYINT(1) NOT NULL DEFAULT 0,
  `show_phone` TINYINT(1) NOT NULL DEFAULT 1,
  `show_email` TINYINT(1) NOT NULL DEFAULT 1,
  `approval_status` ENUM('approved', 'pending', 'rejected') NOT NULL DEFAULT 'approved',
  `pending_changes` LONGTEXT DEFAULT NULL,
  `last_approved_date` VARCHAR(50) DEFAULT NULL,
  `is_demo_sample` TINYINT(1) NOT NULL DEFAULT 1,
  INDEX `idx_role_cat` (`role_category`),
  INDEX `idx_approval` (`approval_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 3. PANCHAYAT MEMBERS DIRECTORY (Public view)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `members`;
CREATE TABLE `members` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `role` VARCHAR(150) NOT NULL,
  `ward` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `department` VARCHAR(150) NOT NULL,
  `photo` TEXT DEFAULT NULL,
  `display_order` INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 4. CITIZEN GRIEVANCE REDRESSAL / COMPLAINTS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `complaints`;
CREATE TABLE `complaints` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `citizen_email` VARCHAR(150) NOT NULL,
  `villager_name` VARCHAR(150) NOT NULL,
  `mobile` VARCHAR(25) NOT NULL,
  `village` VARCHAR(100) NOT NULL DEFAULT 'Parchuru (Headquarters)',
  `mandal` VARCHAR(100) NOT NULL DEFAULT 'Parchuru',
  `district` VARCHAR(100) NOT NULL DEFAULT 'Bapatla',
  `ward` VARCHAR(50) NOT NULL,
  `category` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `photo` TEXT DEFAULT NULL,
  `date_filed` VARCHAR(50) NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'Submitted',
  `assigned_officer` VARCHAR(150) DEFAULT NULL,
  `admin_remarks` TEXT DEFAULT NULL,
  `resolution_summary` TEXT DEFAULT NULL,
  `resolution_proof_photo` TEXT DEFAULT NULL,
  `citizen_confirmed` TINYINT(1) NOT NULL DEFAULT 0,
  `reopen_reason` TEXT DEFAULT NULL,
  `resolved_date` VARCHAR(50) DEFAULT NULL,
  `resolved_by` VARCHAR(150) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_status` (`status`),
  INDEX `idx_ward` (`ward`),
  INDEX `idx_citizen_email` (`citizen_email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 5. GRIEVANCE TIMELINE HISTORY (Audit Trail)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `complaint_timeline`;
CREATE TABLE `complaint_timeline` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `complaint_id` VARCHAR(50) NOT NULL,
  `status` VARCHAR(50) NOT NULL,
  `date` VARCHAR(50) NOT NULL,
  `changed_by` VARCHAR(150) NOT NULL,
  `remarks` TEXT DEFAULT NULL,
  `evidence_photo` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`complaint_id`) REFERENCES `complaints` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 6. FUNDS TRANSACTIONS LEDGER (Revenue & Expenditure)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `funds_transactions`;
CREATE TABLE `funds_transactions` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `type` ENUM('received', 'expenditure') NOT NULL,
  `amount` DECIMAL(14, 2) NOT NULL,
  `year` INT NOT NULL,
  `month` INT NOT NULL,
  `date` VARCHAR(50) NOT NULL,
  `category` VARCHAR(150) NOT NULL,
  `department` VARCHAR(150) NOT NULL,
  `source` VARCHAR(255) NOT NULL,
  `reason` TEXT NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_type` (`type`),
  INDEX `idx_year` (`year`),
  INDEX `idx_department` (`department`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 7. DEVELOPMENT & INFRASTRUCTURE PROJECTS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `projects`;
CREATE TABLE `projects` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `status` ENUM('ongoing', 'upcoming', 'completed', 'cancelled') NOT NULL DEFAULT 'ongoing',
  `description` TEXT NOT NULL,
  `contractor` VARCHAR(255) NOT NULL,
  `date_granted` VARCHAR(50) NOT NULL,
  `expected_completion` VARCHAR(50) NOT NULL,
  `funds_granted` DECIMAL(14, 2) NOT NULL,
  `department` VARCHAR(150) NOT NULL,
  `progress` INT NOT NULL DEFAULT 0,
  `location` VARCHAR(255) NOT NULL,
  `photo` TEXT DEFAULT NULL,
  `cancellation_date` VARCHAR(50) DEFAULT NULL,
  `cancellation_reason` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_status` (`status`),
  INDEX `idx_dept` (`department`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 8. TAXES (House Tax & Water Tax Summary)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `taxes`;
CREATE TABLE `taxes` (
  `tax_type` VARCHAR(50) NOT NULL PRIMARY KEY,
  `total_target` DECIMAL(14, 2) NOT NULL,
  `collected_amount` DECIMAL(14, 2) NOT NULL,
  `pending_amount` DECIMAL(14, 2) NOT NULL,
  `households_total` INT NOT NULL,
  `households_paid` INT NOT NULL,
  `households_pending` INT NOT NULL,
  `last_updated` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 9. VILLAGE EVENTS & PROGRAMMES
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `events`;
CREATE TABLE `events` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `category` ENUM('current', 'upcoming', 'completed') NOT NULL,
  `description` TEXT NOT NULL,
  `date` VARCHAR(50) NOT NULL,
  `time` VARCHAR(50) NOT NULL,
  `venue` VARCHAR(255) NOT NULL,
  `organizer` VARCHAR(255) NOT NULL,
  `status` VARCHAR(50) NOT NULL,
  `image` TEXT DEFAULT NULL,
  INDEX `idx_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 10. MANDATED DEPARTMENTS (10 Core Sectors)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `departments`;
CREATE TABLE `departments` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `officer` VARCHAR(255) NOT NULL,
  `projects_count` INT NOT NULL DEFAULT 0,
  `funds_used` DECIMAL(14, 2) NOT NULL DEFAULT 0,
  `expected_completion` VARCHAR(100) NOT NULL,
  `status` VARCHAR(100) NOT NULL,
  `contact` VARCHAR(255) NOT NULL,
  `responsibilities` TEXT NOT NULL,
  `display_order` INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 11. PUBLIC DOCUMENTS, CIRCULARS & RESOLUTIONS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `documents`;
CREATE TABLE `documents` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(150) NOT NULL,
  `upload_date` VARCHAR(50) NOT NULL,
  `file_size` VARCHAR(50) NOT NULL,
  `format` VARCHAR(20) NOT NULL DEFAULT 'PDF',
  `description` TEXT NOT NULL,
  `file_path` VARCHAR(255) DEFAULT NULL,
  INDEX `idx_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 12. GOVERNMENT WELFARE SCHEMES (12 Core Schemes)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `schemes`;
CREATE TABLE `schemes` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `level` VARCHAR(100) NOT NULL,
  `about` TEXT NOT NULL,
  `eligibility` TEXT NOT NULL,
  `application_process` TEXT NOT NULL,
  `benefit` TEXT NOT NULL,
  `documents` TEXT NOT NULL,
  `portal` VARCHAR(255) NOT NULL,
  INDEX `idx_category` (`category`),
  INDEX `idx_level` (`level`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 13. VILLAGE GALLERY (Photos & Videos)
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `gallery`;
CREATE TABLE `gallery` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `type` ENUM('photo', 'video') NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `date` VARCHAR(50) NOT NULL,
  `media_url` TEXT NOT NULL,
  `video_thumb` TEXT DEFAULT NULL,
  `description` TEXT NOT NULL,
  INDEX `idx_type` (`type`),
  INDEX `idx_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 14. ANNOUNCEMENTS & HERO NOTICES
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `announcements`;
CREATE TABLE `announcements` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `content` TEXT NOT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `display_order` INT NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 15. GRAMA SABHA & MGNREGA MEETINGS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `meetings`;
CREATE TABLE `meetings` (
  `meeting_type` VARCHAR(50) NOT NULL PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `date` VARCHAR(50) NOT NULL,
  `time` VARCHAR(50) NOT NULL,
  `venue` VARCHAR(255) NOT NULL,
  `chairperson` VARCHAR(150) NOT NULL,
  `agenda_json` LONGTEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 16. IN-APP NOTIFICATIONS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `recipient_email` VARCHAR(150) NOT NULL,
  `grievance_id` VARCHAR(50) DEFAULT NULL,
  `title` VARCHAR(255) NOT NULL,
  `title_te` VARCHAR(255) DEFAULT NULL,
  `message` TEXT NOT NULL,
  `message_te` TEXT DEFAULT NULL,
  `timestamp` VARCHAR(50) NOT NULL,
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_recipient` (`recipient_email`),
  INDEX `idx_read` (`is_read`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 17. SYSTEM AUDIT LOGS
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `system_audit_logs`;
CREATE TABLE `system_audit_logs` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `timestamp` VARCHAR(50) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `action` VARCHAR(150) NOT NULL,
  `target_id` VARCHAR(100) NOT NULL,
  `target_title` VARCHAR(255) NOT NULL,
  `performed_by` VARCHAR(150) NOT NULL,
  `status_before` VARCHAR(100) NOT NULL DEFAULT 'None',
  `status_after` VARCHAR(100) NOT NULL DEFAULT 'Active',
  `notes` TEXT DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 18. EMPLOYMENT SCHEMES & LOCAL OPPORTUNITIES
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `employment_schemes`;
CREATE TABLE `employment_schemes` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `name_te` VARCHAR(255) DEFAULT NULL,
  `level` VARCHAR(50) NOT NULL,
  `level_category` VARCHAR(50) NOT NULL,
  `delivery_through_ap` TEXT DEFAULT NULL,
  `department` VARCHAR(255) NOT NULL,
  `purpose` TEXT NOT NULL,
  `who_can_apply` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `category_label` VARCHAR(150) NOT NULL,
  `eligibility` TEXT NOT NULL,
  `benefits` TEXT NOT NULL,
  `required_documents` TEXT NOT NULL,
  `application_steps` TEXT NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'Open',
  `status_label` VARCHAR(100) NOT NULL,
  `dates` VARCHAR(150) NOT NULL,
  `official_source` VARCHAR(255) NOT NULL,
  `source_url` VARCHAR(255) NOT NULL,
  `myscheme_url` VARCHAR(255) DEFAULT NULL,
  `last_verified` VARCHAR(50) NOT NULL,
  `verified_by` VARCHAR(150) NOT NULL,
  `location` VARCHAR(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

DROP TABLE IF EXISTS `local_opportunities`;
CREATE TABLE `local_opportunities` (
  `id` VARCHAR(50) NOT NULL PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `title_te` VARCHAR(255) DEFAULT NULL,
  `category` VARCHAR(100) NOT NULL,
  `target_audience` VARCHAR(150) NOT NULL,
  `level` VARCHAR(100) NOT NULL,
  `eligibility` TEXT NOT NULL,
  `documents` TEXT NOT NULL,
  `how_to_apply` TEXT NOT NULL,
  `official_source` VARCHAR(255) NOT NULL,
  `source_url` VARCHAR(255) NOT NULL,
  `last_date` VARCHAR(100) NOT NULL,
  `badge` VARCHAR(50) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- STARTER SEED DATA
-- Default password for all initial demo accounts is: admin123
-- SHA-256: 8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918
-- Bcrypt: $2y$10$wTf9t4zT3937L5XzO1D1u.jBfgH8m.YqM3r594wZ14dGz9Lz161m.
-- ==============================================================================

-- 1. SEED ACCOUNTS
INSERT INTO `accounts` 
(`id`, `role`, `role_label`, `name`, `name_te`, `email`, `password_hash`, `auth_provider`, `village`, `mandal`, `district`, `ward`, `phone`, `address`, `contact_preference`, `email_verified`, `approval_status`, `approval_remarks`, `approved_by`, `created_at`, `last_login_at`)
VALUES
('acc-cit-101', 'citizen', 'Citizen (పౌరుడు / నివాసి)', 'Sri G. Venkateswarlu', 'శ్రీ జి. వెంకటేశ్వర్లు', 'citizen.demo@gmail.com', '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', 'password', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 4', '9848011223', 'D.No 4-22, Ramalayam Street, Ward 4', 'in_app', 1, 'approved', 'Citizen registered and verified via OTP.', 'Self OTP', '2026-09-01 09:30:00', '2026-10-14 10:15:00'),
('acc-wm-301', 'ward_member', 'Ward 3 Member & Upa Sarpanch (వార్డు 3 సభ్యులు)', 'Smt. Yeluri Sujatha', 'శ్రీమతి యెలూరి సుజాత', 'ward3.member.demo@gmail.com', '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', 'password', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 3', '9848022334', 'Parchuru Bazaar Street, Ward 3', 'in_app', 1, 'approved', 'Elected Ward Member for Ward 3. Verified by Panchayat Secretary.', 'admin.sec.demo@gmail.com', '2026-08-15 10:00:00', '2026-10-14 11:20:00'),
('acc-wm-601', 'ward_member', 'Ward 6 Member (Sanitation Portfolio) (వార్డు 6 సభ్యులు)', 'Sri G. Sivaiah', 'శ్రీ జి. శివయ్య', 'ward6.member.demo@gmail.com', '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', 'password', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 6', '9848033445', 'ZP High School Cross, Ward 6', 'in_app', 1, 'approved', 'Elected Ward Member for Ward 6. Portfolio: Sanitation & Public Health.', 'admin.sec.demo@gmail.com', '2026-08-15 10:00:00', '2026-10-14 12:45:00'),
('acc-pres-001', 'president', 'Sarpanch / Village President (సర్పంచ్ / ప్రెసిడెంట్)', 'Smt. Mandava Venkata Lakshmi', 'శ్రీమతి మండవ వెంకట లక్ష్మి', 'president.demo@gmail.com', '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', 'password', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Executive (Village-wide)', '9848044556', 'Grama Panchayat Executive Office, Parchuru', 'in_app', 1, 'approved', 'Elected Sarpanch & Executive Head of Grama Panchayat.', 'District Panchayat Officer, Bapatla', '2026-08-01 09:00:00', '2026-10-14 13:10:00'),
('acc-adm-001', 'admin', 'Panchayat Secretary (Grade-I) / Administrator (పంచాయతీ కార్యదర్శి)', 'Sri K. Rama Krishna Reddy', 'శ్రీ కె. రామకృష్ణారెడ్డి', 'admin.sec.demo@gmail.com', '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', 'password', 'Parchuru Mandal', 'Parchuru', 'Bapatla', 'Secretariat Administration', '9848055667', 'Grama Sachivalayam, Main Road, Parchuru', 'in_app', 1, 'approved', 'Statutory Administrative & Drawing Officer (AP PR&RD Dept).', 'Commissioner, PR&RD, AP', '2026-08-01 09:00:00', '2026-10-14 14:00:00'),
('acc-wm-pending-201', 'ward_member', 'Ward 2 Member (Applicant) (వార్డు 2 సభ్యులు - దరఖాస్తుదారు)', 'Sri M. Anjaneyulu', 'శ్రీ ఎం. ఆంజనేయులు', 'ward2.pending@gmail.com', '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', 'password', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 2', '9848066778', 'Near Old Bus Stand, Ward 2', 'in_app', 1, 'pending_approval', 'Awaiting Administrator verification of Form 24 Election Certificate.', NULL, '2026-10-08 16:30:00', NULL);

-- 2. SEED OFFICIAL PROFILES
INSERT INTO `official_profiles`
(`id`, `name`, `role`, `role_category`, `village`, `mandal`, `district`, `ward`, `bio`, `education`, `employment`, `experience`, `address`, `office_location`, `office_phone`, `office_email`, `office_hours`, `photo`, `show_education`, `show_employment`, `show_experience`, `show_address`, `show_phone`, `show_email`, `approval_status`, `last_approved_date`, `is_demo_sample`)
VALUES
('mem-president', 'Smt. Mandava Venkata Lakshmi', 'Sarpanch / Village President (సర్పంచ్)', 'president', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Executive Head (All Wards)', 'Dedicated grassroots leader serving Parchuru Grama Panchayat. Spearheading Jal Jeevan Mission 100% functional household tap connections, modern underground drainage channels, CC roads in Dalit/backward colonies, and digital public transparency.', 'B.A. Public Administration, Acharya Nagarjuna University (1998)', 'Agriculture & Rural Community Development', '12 years in Women Self-Help Groups (Velugu / SERP), 5 years as Grama Sabha Civic Representative, elected Sarpanch in 2021.', 'D.No: 4-82, Ramalayam Street, Near Panchayat Karyalayam, Parchuru - 523169', 'President Executive Chamber, Grama Panchayat Office, Main Road, Parchuru', '+91 86192 23300', 'sarpanch.parchuru-demo@ap.gov.in', 'Monday to Friday: 10:30 AM – 01:00 PM (Public Grievance Hearing)', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80', 1, 1, 1, 0, 1, 1, 'approved', '15/09/2026', 1),
('mem-admin', 'Sri K. Rama Krishna Reddy', 'Panchayat Secretary (Grade-I) / Village Administrator', 'admin', 'Parchuru Mandal', 'Parchuru', 'Bapatla', 'Secretariat Headquarters', 'Gazetted administrative officer authorized under the AP Panchayat Raj Act. Responsible for statutory accounting of central and state grants, CFMS bills, Grama Sabha minutes, birth/death records, RTI inquiries, and monitoring citizen grievances.', 'M.A. Public Administration, Post-Graduate Diploma in Rural Management (NIRDPR, Hyderabad)', 'Department of Panchayati Raj & Rural Development, Govt of Andhra Pradesh', '14 years in civil governance across Prakasam and Bapatla districts; specialized in e-Panchayat implementation and social audits.', 'Staff Quarters, MPDO Complex, Parchuru, Bapatla District - 523169', 'Secretariat Desk, Grama Sachivalayam, Near Bus Stand, Parchuru', '+91 86192 23301', 'sec.parchuru-demo@ap.gov.in', 'Monday to Saturday: 10:00 AM – 05:00 PM (108/1902 Support)', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80', 1, 1, 1, 0, 1, 1, 'approved', '10/09/2026', 1),
('mem-ward-3', 'Smt. Yeluri Sujatha', 'Upa Sarpanch / Ward 3 Representative', 'ward_member', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 3', 'Active ward representative overseeing Ward 3 streetlights, municipal water tankers, and Anganwadi child nutrition camps.', 'B.Sc Community Health & Nutrition, Guntur', 'Organic Dairy Farming & Community Social Worker', '7 years village healthcare volunteer, 2 terms as Ward Member.', 'Ward 3, Near Old Water Tank, Parchuru - 523169', 'Ward Sachivalayam #1, Ward 3, Parchuru', '+91 86192 23302', 'ward3.parchuru-demo@ap.gov.in', 'Tuesday & Thursday: 11:00 AM – 01:00 PM', 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=300&q=80', 1, 1, 1, 0, 1, 1, 'approved', '12/09/2026', 1),
('mem-ward-6', 'Sri G. Sivaiah', 'Ward 6 Representative (Sanitation Portfolio)', 'ward_member', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 6', 'Panchayat body member leading solid waste segregation, vector fogging drives, and drainage desilting programs.', 'Intermediate (BIPC), Govt Junior College, Parchuru', 'Agriculture & Small Enterprise', '9 years active in rural sanitation and youth sports club coordination.', 'Ward 6, Main Bazaar Road, Parchuru - 523169', 'Ward Sachivalayam #2, Ward 6, Parchuru', '+91 86192 23303', 'ward6.parchuru-demo@ap.gov.in', 'Wednesday & Saturday: 02:00 PM – 04:00 PM', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80', 1, 1, 1, 0, 1, 1, 'approved', '14/09/2026', 1);

-- 3. SEED MEMBERS DIRECTORY
INSERT INTO `members`
(`id`, `name`, `role`, `ward`, `phone`, `email`, `department`, `photo`, `display_order`)
VALUES
('mem-01', 'Sri Mandava Venkateswara Rao', 'Sarpanch / President', 'Executive Head (All Wards)', '+91 94401 23456', 'sarpanch.parchuru@ap.gov.in', 'General Administration & Village Development', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80', 1),
('mem-02', 'Smt. Yeluri Sujatha', 'Upa Sarpanch / Vice President', 'Ward 3', '+91 94401 23457', 'vicepresident.parchuru@ap.gov.in', 'Education & Health Welfare', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80', 2),
('mem-03', 'Sri K. Rama Krishna Reddy', 'Panchayat Secretary (Grade-I)', 'Official Secretariat', '+91 94401 23458', 'sec.parchuru-bpt@ap.gov.in', 'Executive Revenue, Audits & Civil Registrations', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80', 3),
('mem-04', 'Sri G. Sivaiah', 'Sanitation Department Representative', 'Ward 6', '+91 94401 23459', 'sanitation.parchuru@ap.gov.in', 'Solid Waste Management & Drainage Cleanliness', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80', 4),
('mem-05', 'Sri B. Sambasiva Rao', 'Water Supply Representative', 'Ward 4', '+91 94401 23460', 'water.parchuru@ap.gov.in', 'Drinking Water Supply, RO Plant & Tap Connections', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80', 5),
('mem-06', 'Sri P. Anjaneyulu', 'Streetlight & Electricity Representative', 'Ward 9', '+91 94401 23461', 'power.parchuru@ap.gov.in', 'LED Lighting, Transformers & Energy Conservation', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80', 6),
('mem-07', 'Smt. K. Lakshmi Devi', 'MGNREGA Representative & Field Coordinator', 'Ward 7', '+91 94401 23462', 'mgnrega.parchuru@ap.gov.in', 'Rural Employment, Farm Ponds & Wage Welfare', 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=300&q=80', 7),
('mem-08', 'Smt. D. Parvathi', 'Ward Member (Ward 1)', 'Ward 1', '+91 94401 23463', 'ward1.parchuru@ap.gov.in', 'Public Grievances & Anganwadi Welfare', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80', 8);

-- 4. SEED GRIEVANCES / COMPLAINTS
INSERT INTO `complaints`
(`id`, `citizen_email`, `villager_name`, `mobile`, `village`, `mandal`, `district`, `ward`, `category`, `description`, `location`, `photo`, `date_filed`, `status`, `assigned_officer`, `admin_remarks`, `resolution_summary`, `resolution_proof_photo`, `citizen_confirmed`, `reopen_reason`, `resolved_date`, `resolved_by`, `created_at`)
VALUES
('GRV-2026-1042', 'citizen.demo@gmail.com', 'Sri G. Venkateswarlu', '9848011223', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 4', 'Streetlights & Electrical Safety', 'LED streetlight fixture on Pole #14 near Ramalayam street has been flickering and completely extinguished for the last 3 days.', 'Near Ramalayam Temple, Pole #14, Ward 4', 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80', '04/10/2026', 'Action Taken / In Progress', 'Sri G. Sivaiah (Ward Representative & Line Inspector)', 'Lineman deployed on site. Replacement LED driver and wiring requisitioned from Panchayat inventory.', NULL, NULL, 0, NULL, NULL, NULL, '2026-10-04 09:15:00'),
('GRV-2026-1039', 'citizen.demo@gmail.com', 'Sri G. Venkateswarlu', '9848011223', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 4', 'Drinking Water Supply (JJM / RWSS)', 'Drinking water pipeline joint leakage on Bazaar street resulting in reduced household pressure and water wastage.', 'Bazaar Street junction near Water Tank, Ward 4', 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80', '01/10/2026', 'Resolved', 'RWSS Assistant Engineer & Ward 4 Team', 'Main valve replaced, collar clamp bolted, and 55 LPCD normal pressure verified.', 'Pipeline leakage repaired with high-density collar clamp. Water supply pressure restored to 55 LPCD and trench repaved.', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 0, NULL, '03/10/2026, 04:30 PM IST', 'Sri K. Rama Krishna Reddy (Administrator)', '2026-10-01 08:30:00'),
('GRV-2026-1035', 'subbamma.demo@gmail.com', 'Smt. K. Subbamma', '9989022334', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 3', 'Sanitation & Solid Waste Management', 'Blocked masonry side-drain causing dirty water accumulation near Cherukuri road entrance.', 'Cherukuri Road Entrance, Ward 3', NULL, '28/09/2026', 'Resolved', 'Smt. Yeluri Sujatha (Ward 3 Member)', 'Desilting completed and drain covered with RCC slabs.', 'Drain desilted completely, silt transported to composting yard, and RCC cover slabs reinstalled.', 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=600&q=80', 1, NULL, '30/09/2026, 03:00 PM IST', 'Smt. Yeluri Sujatha (Ward 3 Member)', '2026-09-28 10:00:00'),
('GRV-2026-1051', 'citizen.demo@gmail.com', 'Sri G. Venkateswarlu', '9848011223', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 4', 'CC Roads, Side Drains & Repairs', 'Pothole formation on CC road outside community hall causing scooter skid accidents during rain.', 'Community Hall Approach, Ward 4', NULL, '25/09/2026', 'Reopened', 'Engineering Assistant & Ward 4 Member', 'Case reopened by citizen stating temporary patch was washed away by overnight rainfall. Engineering team reassigned for concrete mending.', 'Temporary gravel dressing was applied.', 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80', 0, 'Temporary gravel filler was washed out during overnight heavy rain. Proper M20 concrete patching is required to prevent accidents.', NULL, NULL, '2026-09-25 11:30:00'),
('GRV-2026-1055', 'ramesh.demo@gmail.com', 'Sri M. Ramesh Babu', '9440188990', 'Parchuru (Headquarters)', 'Parchuru', 'Bapatla', 'Ward 6', 'Sanitation & Solid Waste Management', 'Unattended garden waste and tree branches piled up on public pathway near ZP High School boundary wall.', 'ZP High School Boundary, Ward 6', NULL, '09/10/2026', 'Submitted', 'Sri G. Sivaiah (Ward 6 Member)', 'Logged in digital register. Assigned to Ward 6 sanitation squad.', NULL, NULL, 0, NULL, NULL, NULL, '2026-10-09 15:20:00');

-- 5. SEED COMPLAINT TIMELINE
INSERT INTO `complaint_timeline`
(`complaint_id`, `status`, `date`, `changed_by`, `remarks`, `evidence_photo`)
VALUES
('GRV-2026-1042', 'Submitted', '04/10/2026, 09:15 AM IST', 'Sri G. Venkateswarlu (Citizen)', 'Grievance submitted by citizen via portal with pole location photo.', NULL),
('GRV-2026-1042', 'Acknowledged', '04/10/2026, 02:30 PM IST', 'Sri G. Sivaiah (Ward 6 Member)', 'Inspected pole site. Confirmed driver failure. Escalated to electrical line team.', NULL),
('GRV-2026-1042', 'Action Taken / In Progress', '06/10/2026, 11:00 AM IST', 'Sri K. Rama Krishna Reddy (Panchayat Secretary)', 'Material dispatched from stock. Replacement work currently in progress.', NULL),

('GRV-2026-1039', 'Submitted', '01/10/2026, 08:30 AM IST', 'Sri G. Venkateswarlu (Citizen)', 'Pipeline joint leakage reported with location photo.', NULL),
('GRV-2026-1039', 'Acknowledged', '01/10/2026, 10:45 AM IST', 'Smt. Mandava Venkata Lakshmi (Sarpanch)', 'Reviewed and priority work order issued to RWSS maintenance team.', NULL),
('GRV-2026-1039', 'Action Taken / In Progress', '02/10/2026, 09:00 AM IST', 'Sri K. Rama Krishna Reddy (Administrator)', 'Excavation completed and collar replacement underway.', NULL),
('GRV-2026-1039', 'Resolved', '03/10/2026, 04:30 PM IST', 'Sri K. Rama Krishna Reddy (Administrator)', 'Collar clamp bolted securely, pressure test passed, and trench refilled.', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'),

('GRV-2026-1035', 'Submitted', '28/09/2026, 10:00 AM IST', 'Smt. K. Subbamma (Citizen)', 'Grievance submitted regarding blocked drain.', NULL),
('GRV-2026-1035', 'Acknowledged', '28/09/2026, 01:15 PM IST', 'Smt. Yeluri Sujatha (Ward 3 Member)', 'Inspected spot with sanitation workers. Work scheduled for morning.', NULL),
('GRV-2026-1035', 'Action Taken / In Progress', '29/09/2026, 08:30 AM IST', 'Smt. Yeluri Sujatha (Ward 3 Member)', 'Sanitation team deployed for desilting and sludge disposal.', NULL),
('GRV-2026-1035', 'Resolved', '30/09/2026, 03:00 PM IST', 'Smt. Yeluri Sujatha (Ward 3 Member)', 'Drain cleared of 4 truckloads of silt and treated with bleaching powder.', 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=600&q=80'),

('GRV-2026-1051', 'Submitted', '25/09/2026, 11:30 AM IST', 'Sri G. Venkateswarlu (Citizen)', 'Reported road depression.', NULL),
('GRV-2026-1051', 'Acknowledged', '26/09/2026, 09:45 AM IST', 'Sri K. Rama Krishna Reddy (Administrator)', 'Engineering assistant alerted.', NULL),
('GRV-2026-1051', 'Action Taken / In Progress', '27/09/2026, 02:00 PM IST', 'Sri K. Rama Krishna Reddy (Administrator)', 'Gravel packing applied.', NULL),
('GRV-2026-1051', 'Resolved', '28/09/2026, 05:00 PM IST', 'Sri K. Rama Krishna Reddy (Administrator)', 'Surface levelled.', 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=600&q=80'),
('GRV-2026-1051', 'Reopened', '29/09/2026, 09:30 AM IST', 'Sri G. Venkateswarlu (Citizen)', 'Reopened by citizen: Gravel washed away in overnight rain; cement concrete patch required.', NULL),

('GRV-2026-1055', 'Submitted', '09/10/2026, 03:20 PM IST', 'Sri M. Ramesh Babu (Citizen)', 'New grievance registered.', NULL);

-- 6. SEED FUNDS TRANSACTIONS
INSERT INTO `funds_transactions`
(`id`, `type`, `amount`, `year`, `month`, `date`, `category`, `department`, `source`, `reason`)
VALUES
('tx-100', 'received', 200000.00, 2026, 9, '18/09/2026 10:30 AM', 'Road Development Grant', 'Roads and Infrastructure', 'District Panchayat, Bapatla', 'Received from District Panchayat for rural road repairs and pothole filling'),
('tx-101', 'received', 1550000.00, 2026, 9, '15/09/2026 11:30 AM', '15th Finance Commission Grant', 'Roads and Infrastructure', 'Central Government Grant via AP State Treasury', 'Tied grant received for rural internal CC road construction and storm water drains'),
('tx-102', 'expenditure', 420000.00, 2026, 9, '12/09/2026 04:15 PM', 'Road Construction', 'Roads and Infrastructure', 'Panchayat Treasury Account', 'Final milestone payment to contractor for CC road paving in Ward 4 & Ward 5'),
('tx-102b', 'expenditure', 45000.00, 2026, 9, '08/09/2026 02:00 PM', 'Streetlight Repair', 'Streetlights', 'Local Energy Maintenance Fund', 'Spent for replacement and maintenance of broken streetlights and LED bulbs in Ward 3'),
('tx-103', 'received', 820000.00, 2026, 9, '01/09/2026 10:00 AM', 'Jal Jeevan Mission Allocation', 'Water Supply', 'Rural Water Supply & Sanitation (RWSS) AP', 'Grant for replacement of 1.8km distribution pipeline and automatic chlorination plant'),
('tx-104', 'expenditure', 185000.00, 2026, 8, '28/08/2026 02:45 PM', 'Sanitation & Vector Control', 'Sanitation', 'Local Body Fund', 'Procurement of organic mosquito larvicide, lime powder, and battery fogging machines'),
('tx-105', 'received', 640000.00, 2026, 8, '15/08/2026 01:20 PM', 'Property & Water Tax Collection', 'Revenue/Tax Department', 'Citizen Direct Tax Collection Counters & Digital CFMS', 'Q1 village house tax and water tap annual user tariff receipts deposited'),
('tx-106', 'expenditure', 78000.00, 2026, 8, '10/08/2026 05:00 PM', 'Streetlight Maintenance', 'Streetlights', 'Energy Maintenance Allocation', 'Replacement of 42 damaged 45W LED fixtures and automatic dusk-to-dawn sensors'),
('tx-107', 'received', 1200000.00, 2026, 7, '20/07/2026 10:45 AM', 'State Finance Commission Grant', 'Health and Welfare', 'Panchayati Raj Dept, Government of AP', 'Un-tied grant for modernization of village primary health sub-centre and anganwadi'),
('tx-108', 'expenditure', 650000.00, 2026, 7, '05/07/2026 03:30 PM', 'Water Plant Upgrade', 'Water Supply', 'RWSS Tied Fund', 'Installation of 2,000 LPH RO water plant filtration membranes and solar inverter backup'),
('tx-109', 'expenditure', 92000.00, 2026, 6, '22/06/2026 12:15 PM', 'Sanitation Staff Wages', 'Sanitation', 'General Grama Panchayat Fund', 'Disbursement of monthly wages for 8 Grama Swachhata worker team'),
('tx-110', 'received', 640000.00, 2025, 12, '14/12/2025 11:00 AM', 'State Finance Commission Grant', 'Roads and Infrastructure', 'State Treasury AP', 'Winter rural connectivity grant received for link road desilting and side drains');

-- 7. SEED PROJECTS
INSERT INTO `projects`
(`id`, `name`, `status`, `description`, `contractor`, `date_granted`, `expected_completion`, `funds_granted`, `department`, `progress`, `location`, `photo`, `cancellation_date`, `cancellation_reason`)
VALUES
('prj-01', 'Parchuru Main Bazaar to Temple Road CC Paving', 'ongoing', 'Construction of 1.2 KM heavy-duty cement concrete road with side drainage channels and utility duct covers.', 'Sri Sai Venkateswara Infra, Bapatla', '12/04/2026', '15/11/2026', 1450000.00, 'Roads and Infrastructure', 80, 'Ward 4 & Ward 5, Main Bazaar Road', 'https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=600&q=80', NULL, NULL),
('prj-02', 'High-Capacity 2,000 LPH Community RO Drinking Water Plant', 'ongoing', 'Setting up automated solar-powered Reverse Osmosis water kiosk ensuring 20 liters of pure drinking water per family daily.', 'AquaTech Rural Solutions Ltd, Vijayawada', '20/05/2026', '30/10/2026', 850000.00, 'Water Supply', 90, 'Near ZP High School, Ward 2', 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=600&q=80', NULL, NULL),
('prj-03', 'Solar-Powered Energy Efficient Streetlighting Phase-II', 'ongoing', 'Installation of 120 smart LED solar streetlights with dusk-to-dawn sensors covering all arterial roads and SC/ST colonies.', 'Surya Urja Green Power Solutions, Guntur', '15/07/2026', '25/12/2026', 580000.00, 'Streetlights', 45, 'Ward 7, 8, 9 & 11', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80', NULL, NULL),
('prj-04', 'Modern Anganwadi Child Welfare Centre & Play Area', 'upcoming', 'Construction of child-friendly model anganwadi building with nutritious meal kitchen, sanitized toilets, and learning courtyard.', 'Bidding in Progress (Tender No: PR/PAR/2026/08)', '05/08/2026', '30/03/2027', 920000.00, 'Women and Child Welfare', 0, 'Ward 3, Near Rythu Seva Kendram', 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80', NULL, NULL),
('prj-05', 'Underground Storm Drainage Network & Desilting', 'upcoming', 'Comprehensive stormwater drain grid to permanently avoid waterlogging during monsoon downpours.', 'Technical sanction received from Superintending Engineer, Ongole', '01/09/2026', '15/05/2027', 1680000.00, 'Sanitation', 0, 'Wards 1, 2, 6 and Low-Lying Agricultural belts', 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80', NULL, NULL),
('prj-06', 'Overhead Reservoir Water Tank at Railway Colony Junction', 'cancelled', 'Proposed 50,000-liter overhead balancing tank for drinking water storage.', 'Not awarded', '10/01/2026', 'N/A', 1100000.00, 'Water Supply', 0, 'Railway Colony Border, Parchuru', 'https://images.unsplash.com/photo-1508873696983-2df5703bc20d?auto=format&fit=crop&w=600&q=80', '15/05/2026', 'Geotechnical soil testing revealed high groundwater salinity and loose subterranean layer unsuitable for high load. Project funds successfully reallocated to direct pressurized pipeline connection from Krishna Canal intake point under Jal Jeevan Mission.');

-- 8. SEED TAXES
INSERT INTO `taxes`
(`tax_type`, `total_target`, `collected_amount`, `pending_amount`, `households_total`, `households_paid`, `households_pending`, `last_updated`)
VALUES
('houseTax', 1450000.00, 1120000.00, 330000.00, 1650, 1290, 360, '19/09/2026'),
('waterTax', 620000.00, 480000.00, 140000.00, 1200, 940, 260, '19/09/2026');

-- 9. SEED EVENTS
INSERT INTO `events`
(`id`, `name`, `category`, `description`, `date`, `time`, `venue`, `organizer`, `status`, `image`)
VALUES
('ev-01', 'Mega Grama Swachhata & Vector Sanitation Drive', 'current', 'Community cleanup drive covering all village drains, fogging against mosquitoes, and free distribution of bleaching packets.', '20/09/2026', '07:30 AM - 12:30 PM', 'Starting from Parchuru Bus Stand Circle to All Wards', 'Sanitation Dept & NSS Volunteers', 'Running Today', 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80'),
('ev-02', 'Free Village Comprehensive Health & Eye Screening Camp', 'upcoming', 'Diagnostic camp with general physicians, ophthalmologists, free BP/Sugar tests, and distribution of subsidized spectacles.', '02/10/2026', '09:00 AM - 04:00 PM', 'Zilla Parishad High School Grounds, Parchuru', 'Health & Welfare Dept in association with District Hospital Bapatla', 'Upcoming', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80'),
('ev-03', 'Vana Mahotsavam: Haritha Andhra Tree Plantation Camp', 'upcoming', 'Distribution of 2,500 fruit and shade tree saplings (Neem, Guava, Jamun) to farmers and households with tree guard kits.', '15/10/2026', '08:30 AM', 'Rythu Bharosa Kendram (RBK), Parchuru', 'Agriculture & Forest Dept', 'Upcoming', 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80'),
('ev-04', '79th Independence Day Grama Celebrations & Flag Hoisting', 'completed', 'Ceremonial flag hoisting, cultural dances by school students, felicitation of veteran village farmers and top academic students.', '15/08/2026', '08:00 AM', 'Panchayat Office Grounds, Parchuru', 'Grama Panchayat Body', 'Completed', 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80'),
('ev-05', 'National Pulse Polio Universal Immunization Drive', 'completed', 'Administered polio immunization drops to 480 children aged 0-5 years across 6 village booths with 100% target coverage.', '23/06/2026', '08:00 AM - 05:00 PM', 'Village Health Sub-Centre & Mobile Anganwadi Booths', 'Medical Officer, PHC Parchuru', 'Completed', 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80');

-- 10. SEED DEPARTMENTS
INSERT INTO `departments`
(`id`, `name`, `officer`, `projects_count`, `funds_used`, `expected_completion`, `status`, `contact`, `responsibilities`, `display_order`)
VALUES
('dept-01', 'Sanitation Department', 'Sri G. Sivaiah (Sanitation Inspector)', 3, 420000.00, 'Ongoing Regular Operation', 'Active & Monitored', '+91 94401 23459 | sanitation.parchuru@ap.gov.in', 'Door-to-door waste collection, drainage desilting, mosquito fogging, public toilet sanitation.', 1),
('dept-02', 'Water Supply Department', 'Sri B. Sambasiva Rao (Water Works Engineer)', 2, 1470000.00, '30/10/2026', 'Active & Upgrading', '+91 94401 23460 | water.parchuru@ap.gov.in', 'Daily tap water delivery, RO plant operation, pipeline leak fixes, Jal Jeevan Mission execution.', 2),
('dept-03', 'Roads and Infrastructure', 'Sri M. Venkateswara Rao & Assistant Engineer (PR)', 2, 1450000.00, '15/11/2026', 'Under Construction', '+91 94401 23456 | roads.parchuru@ap.gov.in', 'Cement concrete road paving, culvert repairs, storm drains, street signboards.', 3),
('dept-04', 'Streetlights & Electricity', 'Sri P. Anjaneyulu (Line Inspector)', 1, 210000.00, '25/12/2026', 'Phase II Installation', '+91 94401 23461 | power.parchuru@ap.gov.in', 'LED streetlights, automated timers, daytime blackout fixes, high-mast lamps.', 4),
('dept-05', 'Health and Welfare', 'Dr. K. Srinivas (Medical Officer, PHC Parchuru)', 2, 380000.00, 'Continuous Community Care', 'Functional Daily', '+91 86192 23344 | phc.parchuru@ap.gov.in', 'Primary health clinic, maternal care, routine child immunization, seasonal fever clinics.', 5),
('dept-06', 'Education Department', 'Smt. Yeluri Sujatha & Mandal Education Officer (MEO)', 1, 520000.00, '20/11/2026', 'Nadu-Nedu Upgrades', '+91 94401 23457 | edu.parchuru@ap.gov.in', 'Government schools infrastructure, midday meal quality inspection, digital smart classrooms.', 6),
('dept-07', 'Agriculture Department', 'Sri T. Harish (Village Agriculture Assistant - VAA)', 3, 340000.00, 'Kharif & Rabi Cycles', 'RBK Operational', '+91 98480 34567 | rbk.parchuru@ap.gov.in', 'Rythu Bharosa Kendram, seed/fertilizer distribution, soil health cards, crop insurance e-crop.', 7),
('dept-08', 'MGNREGA Department', 'Smt. K. Lakshmi Devi (Field Assistant / Coordinator)', 4, 890000.00, 'Weekly Muster Rolls', 'Active Worksite', '+91 94401 23462 | mgnrega.parchuru@ap.gov.in', '100 days guaranteed wage employment, pond desilting, plantation trenches, wage payment tracking.', 8),
('dept-09', 'Women and Child Welfare', 'Smt. D. Parvathi (CDPO & Anganwadi Supervisor)', 2, 460000.00, '30/03/2027', 'Active Monitoring', '+91 94401 23463 | wcw.parchuru@ap.gov.in', 'Anganwadi centers, YSR Sampoorna Poshana nutritious rations, girl child welfare.', 9),
('dept-10', 'Revenue / Tax Department', 'Sri K. Rama Krishna Reddy (Panchayat Secretary)', 1, 120000.00, 'Year-Round Operation', 'Collection Active', '+91 94401 23458 | sec.parchuru-bpt@ap.gov.in', 'Property tax assessments, tap water tariff receipts, trade licensing, birth/death records.', 10);

-- 11. SEED DOCUMENTS
INSERT INTO `documents`
(`id`, `title`, `category`, `upload_date`, `file_size`, `format`, `description`, `file_path`)
VALUES
('doc-01', 'Grama Sabha Resolution No. 4/2026: Annual Budget Approval', 'Grama Sabha Meeting Minutes', '15/07/2026', '1.4 MB', 'PDF', 'Official unanimous resolution passed by Parchuru Grama Sabha approving development estimates for FY 2026-27.', 'docs/grama_sabha_res_04_2026.pdf'),
('doc-02', '15th Finance Commission Fund Utilization Audit Report (Q1 2026-27)', 'Fund Utilization Reports', '05/08/2026', '2.1 MB', 'PDF', 'Certified audit statements of central tied and untied grants with voucher lists and geotagged project completion proofs.', 'docs/15th_fc_audit_q1_2026.pdf'),
('doc-03', 'Panchayat Annual Budget Estimates 2026-27 Summary', 'Budget Reports', '01/04/2026', '980 KB', 'PDF', 'Projected revenues from house tax, trade licenses, state transfers, and allocated capital expenditures.', 'docs/annual_budget_2026_27.pdf'),
('doc-04', 'Revised House Tax and Water User Charges Assessment Notice 2026', 'Tax Notices', '10/05/2026', '650 KB', 'PDF', 'Schedule of property tax slabs based on plinth area and annual water tap maintenance guidelines.', 'docs/tax_assessment_notice_2026.pdf'),
('doc-05', 'Application Form: New Domestic Drinking Water Tap Connection', 'Application Forms', '20/03/2026', '420 KB', 'PDF', 'Standard citizen application form along with list of required attachments for household water connection.', 'docs/tap_connection_form.pdf'),
('doc-06', 'Application Form: Building Construction Permission & NOC', 'Application Forms', '12/02/2026', '510 KB', 'PDF', 'Panchayat layout and individual house construction approval request format under AP Panchayat Raj Act.', 'docs/building_permission_noc.pdf'),
('doc-07', 'Jal Jeevan Mission Detailed Project Report (DPR) - Parchuru Mandal', 'Project Documents', '18/06/2026', '4.8 MB', 'PDF', 'Complete engineering blueprint for tap connections, chlorination, and solar pump storage systems.', 'docs/jjm_parchuru_dpr.pdf'),
('doc-08', 'Govt of AP Circular: Monsoon Dengue Prevention & Disinfection Mandate', 'Government Circulars', '18/09/2026', '750 KB', 'PDF', 'Directive instructing daily fogging in all wards, drain flushing, and zero stagnant water enforcement.', 'docs/ap_dengue_prevention_2026.pdf');

-- 12. SEED WELFARE SCHEMES
INSERT INTO `schemes`
(`id`, `name`, `category`, `level`, `about`, `eligibility`, `application_process`, `benefit`, `documents`, `portal`)
VALUES
('sch-01', 'Pradhan Mantri Mudra Yojana (PMMY)', 'Business', 'Central Government', 'Provides collateral-free institutional micro-credit loans up to ₹10 Lakhs to non-corporate, non-farm small and micro enterprises.', 'Any Indian citizen or rural entrepreneur having a viable business plan for trading, manufacturing, or service sectors.', 'Apply online at udyamimitra.in or submit project loan proposal at any Parchuru nationalized or Grameena bank branch.', 'Loans under Shishu (up to ₹50,000), Kishore (₹50,000 to ₹5 Lakh), and Tarun (₹5 Lakh to ₹10 Lakh) with minimal interest.', 'Aadhaar Card, PAN Card, Business Address Proof, 6 months bank statement, quotation for machinery/stock.', 'https://www.mudra.org.in'),
('sch-02', 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)', 'Employment', 'Central & State', 'Guarantees at least 100 days of wage employment in every financial year to adult members of rural households willing to do unskilled manual work.', 'All adult members of rural households residing in Parchuru Grama Panchayat boundaries.', 'Submit Form 1 at Panchayat Secretariat or Rythu Bharosa Kendram. Job cards are issued within 15 days.', 'Statutory minimum daily wage credited directly to bank/post office account within 15 days of muster roll submission.', 'Aadhaar Card, Ration Card / Rice Card, Passport size photo, Active Bank Account Passbook.', 'https://nrega.nic.in'),
('sch-03', 'Pradhan Mantri Awas Yojana – Gramin (PMAY-G)', 'Housing', 'Central & State', 'Provides financial assistance to homeless families and those living in kutcha or dilapidated houses for pucca house construction.', 'Households categorized under SECC 2011 deprivation criteria and Grama Sabha validated beneficiary list with no pucca house in India.', 'Beneficiary list prepared via Awaas+ survey and verified by Grama Sabha. Applications verified by Panchayat Secretary.', 'Financial grant of ₹1,30,000 to ₹1,50,000 in geo-tagged installments + 90 days MGNREGA unskilled wage assistance.', 'Aadhaar Card, Land possession certificate / D-Form patta, Bank Passbook, MGNREGA Job Card.', 'https://pmayg.nic.in'),
('sch-04', 'PM-KISAN Samman Nidhi', 'Agriculture', 'Central Government', 'Direct income support to all landholding farmer families across the country to supplement financial needs for agricultural inputs.', 'Farmer families with cultivable landholding in revenue records (excluding institutional landholders and IT taxpayers).', 'Register at Rythu Bharosa Kendram (RBK) or online on pmkisan.gov.in with land revenue 1-B adangal.', '₹6,000 per year paid in three equal four-monthly installments of ₹2,000 directly into Aadhaar-linked bank accounts.', 'Aadhaar Card, 1-B Record of Rights, Pattadar Passbook, Aadhaar-seeded Bank Account.', 'https://pmkisan.gov.in'),
('sch-05', 'Ayushman Bharat / PM-JAY & Dr. YSR Aarogyasri', 'Health', 'Central & State', 'Flagship health assurance scheme providing cashless tertiary and secondary healthcare coverage in empanelled network hospitals.', 'Families possessing Rice Card / BPL card or listed under socio-economic deprivation database.', 'Visit Parchuru PHC or any empanelled hospital with Aarogyasri / Rice card. Aarogya Mithra assists on-spot.', 'Cashless coverage up to ₹5,00,000 per family per year for over 2,400 specified surgeries, hospitalizations, and therapies.', 'Aadhaar Card, AP Rice Card, Family Member ID Proof.', 'https://pmjay.gov.in'),
('sch-06', 'Swachh Bharat Mission – Gramin (SBM-G)', 'Health', 'Central & State', 'Promotes universal sanitation coverage, elimination of open defecation, and sustained rural solid and liquid waste management.', 'Rural households without an existing toilet (Individual Household Latrine - IHHL).', 'Submit application to Panchayat Sanitation Wing or apply via sbm.gov.in citizen portal.', 'Financial incentive of ₹12,000 for construction of twin-pit pour-flush individual household latrine.', 'Aadhaar Card, Bank Passbook copy, Electricity Bill / Residence Certificate, Photograph of construction site.', 'https://swachhbharatmission.ddws.gov.in'),
('sch-07', 'Jal Jeevan Mission (Har Ghar Jal)', 'Health', 'Central & State', 'Aims to provide safe and adequate drinking water through individual Functional Household Tap Connections (FHTC) to every rural home.', 'Every registered residential household in Parchuru Mandal villages without tap water connectivity.', 'Survey conducted by Grama Panchayat Village Water & Sanitation Committee (VWSC). Submit tap request form at Panchayat office.', 'Potable piped drinking water supply of 55 liters per capita per day directly at home doorstep.', 'Aadhaar Card, House Tax Assessment Receipt, Ward Number details.', 'https://jaljeevanmission.gov.in'),
('sch-08', 'Pradhan Mantri Ujjwala Yojana (PMUY 2.0)', 'Women', 'Central Government', 'Provides deposit-free LPG cooking gas connections to adult women belonging to poor households to protect health from smoke hazard.', 'Adult woman from BPL / SC / ST / PMAY-G beneficiary household without existing LPG connection in the same dwelling.', 'Submit form at nearest Parchuru Indane / Bharat Gas / HP Gas LPG distributorship or through Grama Ward Sachivalayam.', 'Free LPG connection with security deposit waived, first refill cylinder free of cost, and free hotplate/stove.', 'Aadhaar Card of Applicant and adult family members, AP Rice Card, Bank Account Details (IFSC).', 'https://www.pmuy.gov.in'),
('sch-09', 'National Social Assistance Programme (NSAP) Pensions', 'Pension', 'Central Government', 'Provides social security pensions to elderly persons, widows, and persons with disabilities living below the poverty line.', 'Senior citizens aged 60+, destitute widows aged 40+, and severely disabled persons belonging to BPL households.', 'Apply at Panchayat Secretariat. Applications evaluated by Panchayat Secretary and verified by Mandal Tehsildar.', 'Monthly direct pension remittance ensuring dignified living support.', 'Aadhaar Card, Age Proof / Medical Disability Certificate, BPL Card, Bank/Post Office Account.', 'https://nsap.nic.in'),
('sch-10', 'Sukanya Samriddhi Yojana (SSY)', 'Education', 'Central Government', 'Government-backed savings scheme for girl children as part of Beti Bachao, Beti Padhao campaign offering attractive interest rates.', 'Parents or legal guardians of a girl child below 10 years of age (maximum 2 girl children per family).', 'Open account at Parchuru Post Office or any public sector bank with minimum deposit of ₹250.', 'High government-guaranteed interest rate (currently 8.2% p.a.), exempt under 80C, matures for higher education/marriage at age 21.', 'Birth Certificate of Girl Child, Aadhaar Card of Parent/Guardian, Address Proof, Initial deposit ₹250.', 'https://www.indiapost.gov.in'),
('sch-11', 'Andhra Pradesh YSR Pension Kanuka', 'Pension', 'Andhra Pradesh State', 'Welfare monthly pension scheme by Government of Andhra Pradesh to impoverished seniors, widows, disabled, and single women.', 'Residents of AP possessing Rice Card; Old age pension (60+ yrs), Widow pension, Weavers, Toddy tappers, Dialysis patients.', 'Apply via Grama Sachivalayam volunteer desk in your ward. Verification completed within 21 days.', 'Monthly direct doorstep cash disbursement of ₹3,000 to ₹4,000 per month on the 1st of every month.', 'Aadhaar Card, Rice Card, Age proof / Death certificate of spouse (for widow pension), Medical certificate (for disability).', 'https://sspensions.ap.gov.in'),
('sch-12', 'Andhra Pradesh Rythu Bharosa', 'Agriculture', 'Andhra Pradesh State', 'Financial assistance program by Govt of AP for farmers (including tenant farmers belonging to SC/ST/BC/Minority) for crop investment.', 'Land-owning cultivators and recognized CCPA tenant farmers cultivating agriculture in Parchuru Mandal.', 'Enrollment handled at Rythu Bharosa Kendram (RBK) through e-Crop biometric verification.', 'Total ₹13,500 financial grant per year (combined with PM-KISAN) provided before sowing seasons in three installments.', 'Pattadar Passbook, CCRC Card (for tenant farmers), Aadhaar Card, Rice Card, Bank Account.', 'https://karshak.ap.gov.in');

-- 13. SEED GALLERY
INSERT INTO `gallery`
(`id`, `title`, `type`, `category`, `date`, `media_url`, `video_thumb`, `description`)
VALUES
('gal-01', 'Grama Sabha Public Deliberations & Q2 Budget Review', 'photo', 'Grama Sabha meetings', '15/07/2026', 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80', NULL, 'Active citizen participation during discussion of village infrastructure grants at Panchayat Community Hall.'),
('gal-02', 'CC Road Laying & Leveling Work in Ward 4', 'photo', 'Development works', '10/08/2026', 'https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=800&q=80', NULL, 'Heavy road paver concrete laying with quality slump test overseen by Panchayat engineering team.'),
('gal-03', '79th Independence Day Flag Hoisting & Celebrations', 'photo', 'National festival celebrations', '15/08/2026', 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80', NULL, 'Sarpanch hoisting the National Flag accompanied by village elders, school students, and ward representatives.'),
('gal-04', 'Mosquito Larvicide & Fogging Awareness Campaign', 'photo', 'Public awareness programmes', '05/09/2026', 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80', NULL, 'Health workers educating villagers on clearing stagnant water to prevent monsoon viral fevers.'),
('gal-05', 'Solar Streetlight Installation in SC Colony', 'photo', 'Development works', '18/08/2026', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80', NULL, 'Installation of durable 45W smart solar streetlights on newly constructed poles.'),
('gal-06', 'Ugadi Rural Folk Dance & Cultural Fair 2026', 'photo', 'Village events', '09/04/2026', 'https://images.unsplash.com/photo-1609137144822-0d102e3b2e79?auto=format&fit=crop&w=800&q=80', NULL, 'Villagers gathered for traditional Ugadi celebrations and Panchanga Sravanam at temple courtyard.'),
('gal-07', 'Documentary: Modernizing Parchuru Drinking Water', 'video', 'Development works', '25/08/2026', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=800&q=80', 'Walkthrough of how the RO water plant and Jal Jeevan Mission pipelines operate daily.');

-- 14. SEED ANNOUNCEMENTS
INSERT INTO `announcements`
(`content`, `is_active`, `display_order`)
VALUES
('Notice: Next Grama Sabha scheduled on 28th September 2026 at 10:30 AM at Panchayat Community Hall. All villagers are cordially requested to attend.', 1, 1),
('Jal Jeevan Mission: Tap water quality testing and pipeline maintenance work commencing across Wards 3, 4, and 7 from Monday.', 1, 2),
('Rythu Bharosa & PM-KISAN e-KYC biometric verification camp is open at Rythu Bharosa Kendram (RBK) till 30th September.', 1, 3),
('House Tax & Water Tax rebate of 5% is available for payments completed before 31st October 2026.', 1, 4);

-- 15. SEED MEETINGS
INSERT INTO `meetings`
(`meeting_type`, `title`, `date`, `time`, `venue`, `chairperson`, `agenda_json`)
VALUES
('gramaSabha', 'Quarterly Public Grama Sabha Meeting', '28/09/2026', '10:30 AM', 'Panchayat Community Hall, Main Road, Parchuru', 'Sri M. Venkateswara Rao (Sarpanch)', '["Review of Q2 2026-27 Revenue and Expenditure audit report","Approval of new Cement Concrete (CC) road in Ward 6 & 8","Selection of eligible beneficiaries for PMAY-Gramin housing phase 3","Sanitation & monsoon vector control measures discussion","Public grievance hearing directly by Panchayat body"]'),
('mgnrega', 'MGNREGA Social Audit & Rozgar Diwas', '05/10/2026', '11:00 AM', 'Rythu Bharosa Kendram (RBK) Meeting Hall, Parchuru', 'Smt. K. Lakshmi Devi (MGNREGA Coordinator)', '["Social audit of village pond desilting work in Cherukur Road","Issuance of new job cards to eligible rural households","Approval of field channel bunding works for upcoming rabi season","Wage payment verification and grievance resolution for muster roll workers"]');

-- 16. SEED NOTIFICATIONS
INSERT INTO `notifications`
(`id`, `recipient_email`, `grievance_id`, `title`, `title_te`, `message`, `message_te`, `timestamp`, `is_read`)
VALUES
('notif-101', 'citizen.demo@gmail.com', 'GRV-2026-1039', 'Grievance Resolved — Action Required', 'ఫిర్యాదు పరిష్కరించబడింది — మీ నిర్ధారణ అవసరం', 'Your drinking water grievance GRV-2026-1039 has been marked Resolved. Please view the proof photo and confirm resolution.', 'మీ తాగునీటి ఫిర్యాదు GRV-2026-1039 పరిష్కరించబడింది. దయచేసి పని పూర్తి ఫోటోను చూసి నిర్ధారించండి.', '03/10/2026, 04:35 PM IST', 0),
('notif-102', 'citizen.demo@gmail.com', 'GRV-2026-1042', 'Grievance Update: In Progress', 'ఫిర్యాదు స్థితి నవీకరణ: పురోగతిలో ఉంది', 'Sri K. Rama Krishna Reddy (Administrator) updated GRV-2026-1042: Material dispatched from stock, replacement underway.', 'శ్రీ కె. రామకృష్ణారెడ్డి గారు ఫిర్యాదు GRV-2026-1042ని నవీకరించారు: వీధి దీపాల మరమ్మతు పనులు ప్రారంభమయ్యాయి.', '06/10/2026, 11:05 AM IST', 0),
('notif-103', 'ward6.member.demo@gmail.com', 'GRV-2026-1055', 'New Grievance Assigned to Ward 6', 'వార్డు 6కు కొత్త ఫిర్యాదు కేటాయించబడింది', 'New grievance GRV-2026-1055 (Sanitation) registered in Ward 6. Awaiting acknowledgement.', 'వార్డు 6లో కొత్త పారిశుధ్య సమస్య GRV-2026-1055 నమోదైంది. దయచేసి పరిశీలించండి.', '09/10/2026, 03:22 PM IST', 0);

-- 17. SEED AUDIT LOGS
INSERT INTO `system_audit_logs`
(`id`, `timestamp`, `category`, `action`, `target_id`, `target_title`, `performed_by`, `status_before`, `status_after`, `notes`)
VALUES
('aud-sys-101', '2026-10-09 15:20 IST', 'GRIEVANCE_SUBMISSION', 'Grievance Filed', 'GRV-2026-1055', 'Sanitation near ZP High School (Ward 6)', 'Sri M. Ramesh Babu (Citizen)', 'None', 'Submitted', 'Citizen registered new civic grievance with Ward 6 tagging.'),
('aud-sys-102', '2026-10-08 16:30 IST', 'ACCOUNT_REQUEST', 'Official Registration Request', 'acc-wm-pending-201', 'Sri M. Anjaneyulu (Ward 2 Member Applicant)', 'Sri M. Anjaneyulu (Applicant)', 'Unregistered', 'Pending Approval', 'Submitted Ward Member official credentials request with Form 24 certification.'),
('aud-sys-103', '2026-10-03 16:30 IST', 'GRIEVANCE_RESOLUTION', 'Grievance Resolved with Proof', 'GRV-2026-1039', 'Drinking Water Pipeline Joint Leakage (Ward 4)', 'Sri K. Rama Krishna Reddy (Administrator)', 'Action Taken / In Progress', 'Resolved', 'Collar clamp bolted and completed work photo proof uploaded.'),
('aud-sys-104', '2026-09-29 09:30 IST', 'GRIEVANCE_REOPENED', 'Grievance Reopened by Citizen', 'GRV-2026-1051', 'CC Road Pothole (Ward 4)', 'Sri G. Venkateswarlu (Citizen)', 'Resolved', 'Reopened', 'Citizen reported temporary gravel filler washed away by rain; requested M20 concrete patch.');

-- 18. SEED EMPLOYMENT SCHEMES & LOCAL OPPORTUNITIES
INSERT INTO `employment_schemes`
(`id`, `name`, `name_te`, `level`, `level_category`, `delivery_through_ap`, `department`, `purpose`, `who_can_apply`, `category`, `category_label`, `eligibility`, `benefits`, `required_documents`, `application_steps`, `status`, `status_label`, `dates`, `official_source`, `source_url`, `myscheme_url`, `last_verified`, `verified_by`, `location`)
VALUES
('sch-cen-mgnrega', 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)', 'మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ చట్టం (MGNREGA)', 'Central Government', 'central', 'Delivered directly through Andhra Pradesh Gram Panchayats and Village Secretariats.', 'Ministry of Rural Development, Govt of India & AP PR&RD Dept', 'Enhancing livelihood security in rural areas by providing at least 100 days of guaranteed wage employment.', 'Adult rural household members (18+ years) willing to do manual labor', 'wage_employment', 'Guaranteed Wage Employment', 'Any adult member of a rural household residing in the Gram Panchayat area willing to undertake unskilled manual labor.', 'Statutory guaranteed wage (~₹300/day in AP notified by MoRD); equal wages for men and women.', 'Aadhaar Card, AP Rice Card / Ration Card, Bank/Post Office Passbook, Passport photographs.', '1. Submit Form-1 to Village Secretariat. 2. Receive free Job Card within 15 days. 3. Submit work demand.', 'Open', 'Open (Demand Driven Year-Round)', 'Open Year-Round (Guaranteed 100 Days per Financial Year)', 'Ministry of Rural Development (nrega.nic.in)', 'https://nrega.nic.in', 'https://www.myscheme.gov.in/schemes/mgnrega', '2026-09-28', 'Sri K. Rama Krishna Reddy, Panchayat Secretary', 'All Gram Panchayats in Andhra Pradesh'),
('sch-cen-pmegp', 'Prime Minister Employment Generation Programme (PMEGP)', 'ప్రధాన మంత్రి ఉపాధి కల్పన కార్యక్రమం (PMEGP)', 'Central Government', 'central', 'Implemented through KVIC, KVIB and District Industries Centres (DIC) in Andhra Pradesh.', 'Ministry of Micro, Small and Medium Enterprises (MoMSME)', 'Generating continuous, sustainable employment opportunities in rural and urban areas through setting up new self-employment micro-enterprises.', 'Individuals above 18 years, Self Help Groups, Co-operative Societies', 'self_employment', 'Self-Employment & Business Loans', 'Any individual above 18 years of age. For projects costing above ₹10 lakh in manufacturing and ₹5 lakh in service, minimum 8th standard pass required.', 'Subsidized bank-financed projects: Up to ₹50 lakh for manufacturing and ₹20 lakh for service units.', 'Aadhaar, Project Report, Educational Certificate, Special Category Certificate if applicable.', 'Apply online through KVIC PMEGP e-Portal or approach District Industries Centre.', 'Open', 'Open Throughout FY 2026-27', 'Continuous throughout financial year', 'KVIC / Ministry of MSME', 'https://www.kviconline.gov.in/pmegpeportal', 'https://www.myscheme.gov.in/schemes/pmegp', '2026-09-28', 'District Industries Centre (DIC) Officer, Bapatla', 'All Mandals in Andhra Pradesh');

INSERT INTO `local_opportunities`
(`id`, `title`, `title_te`, `category`, `target_audience`, `level`, `eligibility`, `documents`, `how_to_apply`, `official_source`, `source_url`, `last_date`, `badge`)
VALUES
('emp-01', 'MGNREGA 100-Day Guaranteed Wage Employment & Job Card', 'MGNREGA 100 రోజుల హామీ వేతన ఉపాధి & జాబ్ కార్డు', 'Wage Employment', 'All, Farmers, Women, Youth', 'Central & State Government', 'Any adult rural resident aged 18+ willing to undertake unskilled manual work residing in Parchuru Grama Panchayat.', 'Aadhaar Card, AP Rice Card / Ration Card, Bank Account Passbook (Aadhaar linked), Passport photo.', 'Submit Form-1 application at Parchuru Panchayat Office or Rythu Bharosa Kendram (RBK). Job card issued within 15 days free of cost.', 'Ministry of Rural Development, Govt of India', 'https://nrega.nic.in', 'Open Year-Round (100 Days Guaranteed)', 'Active Local Work'),
('emp-02', 'AP Grama & Ward Sachivalayam Functionaries Recruitment Alert', 'ఏపీ గ్రామ & వార్డు సచివాలయ ఉద్యోగాల సమాచారం', 'Government Job', 'Youth, Students', 'Andhra Pradesh State Government', 'Candidates with Intermediate / Degree / Diploma in relevant discipline. Age 18 to 42 years.', 'Aadhaar, SSC Marks Sheet, Highest Degree Certificate, Integrated Community Certificate, Residence Certificate.', 'Apply online through AP Grama/Ward Sachivalayam official recruitment portal when notification is active.', 'AP Department of Gram Volunteers/Ward Volunteers & Village Secretariats', 'https://gramawardsachivalayam.ap.gov.in', 'Watch Official Gazette for Next Notification', 'State Notification');

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;
