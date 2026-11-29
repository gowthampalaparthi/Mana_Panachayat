<?php
/**
 * OUR VILLAGE PANCHAYAT - BOOTSTRAP API ENDPOINT
 * 
 * Aggregates all portal data directly from MySQL tables via PDO
 * and serves it to the frontend store with security, privacy masking, and CSRF tokens.
 */

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/helpers.php';
require_once __DIR__ . '/../includes/auth.php';

setSecurityHeaders();

try {
    $pdo = Database::getConnection();

    // 1. Announcements
    $stmt = $pdo->query("SELECT content FROM announcements WHERE is_active = 1 ORDER BY display_order ASC");
    $announcements = $stmt->fetchAll(PDO::FETCH_COLUMN);

    // 2. Meetings
    $stmt = $pdo->query("SELECT meeting_type, title, date, time, venue, chairperson, agenda_json FROM meetings");
    $meetingsRaw = $stmt->fetchAll();
    $meetings = [];
    foreach ($meetingsRaw as $m) {
        $type = $m['meeting_type'];
        $agenda = json_decode($m['agenda_json'], true) ?: [];
        $meetings[$type] = [
            'title' => $m['title'],
            'date' => $m['date'],
            'time' => $m['time'],
            'venue' => $m['venue'],
            'chairperson' => $m['chairperson'],
            'agenda' => $agenda
        ];
    }

    // 3. Funds & Transactions
    $stmt = $pdo->query("SELECT * FROM funds_transactions ORDER BY year DESC, month DESC, id DESC");
    $transactions = $stmt->fetchAll();
    $receivedTotal = 0;
    $expenditureTotal = 0;
    foreach ($transactions as &$tx) {
        $tx['amount'] = (float) $tx['amount'];
        $tx['year'] = (int) $tx['year'];
        $tx['month'] = (int) $tx['month'];
        if ($tx['type'] === 'received') {
            $receivedTotal += $tx['amount'];
        } else {
            $expenditureTotal += $tx['amount'];
        }
    }
    unset($tx);

    $funds = [
        'receivedTotal' => $receivedTotal,
        'expenditureTotal' => $expenditureTotal,
        'currency' => 'INR',
        'transactions' => $transactions
    ];

    // 4. Projects
    $stmt = $pdo->query("SELECT * FROM projects ORDER BY FIELD(status, 'ongoing', 'upcoming', 'completed', 'cancelled'), id ASC");
    $projects = $stmt->fetchAll();
    foreach ($projects as &$prj) {
        $prj['fundsGranted'] = (float) $prj['funds_granted'];
        $prj['progress'] = (int) $prj['progress'];
        $prj['dateGranted'] = $prj['date_granted'];
        $prj['expectedCompletion'] = $prj['expected_completion'];
        if (!empty($prj['cancellation_date'])) {
            $prj['cancellationDate'] = $prj['cancellation_date'];
            $prj['cancellationReason'] = $prj['cancellation_reason'];
        }
        unset($prj['funds_granted'], $prj['date_granted'], $prj['expected_completion'], $prj['cancellation_date'], $prj['cancellation_reason']);
    }
    unset($prj);

    // 5. Taxes
    $stmt = $pdo->query("SELECT * FROM taxes");
    $taxesRaw = $stmt->fetchAll();
    $taxes = [];
    foreach ($taxesRaw as $t) {
        $type = $t['tax_type'];
        $taxes[$type] = [
            'totalTarget' => (float) $t['total_target'],
            'collectedAmount' => (float) $t['collected_amount'],
            'pendingAmount' => (float) $t['pending_amount'],
            'householdsTotal' => (int) $t['households_total'],
            'householdsPaid' => (int) $t['households_paid'],
            'householdsPending' => (int) $t['households_pending'],
            'lastUpdated' => $t['last_updated']
        ];
    }

    // 6. Members
    $stmt = $pdo->query("SELECT * FROM members ORDER BY display_order ASC");
    $members = $stmt->fetchAll();

    // 7. Official Profiles
    $stmt = $pdo->query("SELECT * FROM official_profiles ORDER BY FIELD(role_category, 'president', 'admin', 'ward_member', 'staff')");
    $memberProfiles = $stmt->fetchAll();
    foreach ($memberProfiles as &$prof) {
        $prof['roleCategory'] = $prof['role_category'];
        $prof['officeLocation'] = $prof['office_location'];
        $prof['officePhone'] = $prof['office_phone'];
        $prof['officeEmail'] = $prof['office_email'];
        $prof['officeHours'] = $prof['office_hours'];
        $prof['visibility'] = [
            'showEducation' => (bool) $prof['show_education'],
            'showEmployment' => (bool) $prof['show_employment'],
            'showExperience' => (bool) $prof['show_experience'],
            'showAddress' => (bool) $prof['show_address'],
            'showPhone' => (bool) $prof['show_phone'],
            'showEmail' => (bool) $prof['show_email']
        ];
        $prof['approvalStatus'] = $prof['approval_status'];
        $prof['pendingChanges'] = $prof['pending_changes'] ? json_decode($prof['pending_changes'], true) : null;
        $prof['lastApprovedDate'] = $prof['last_approved_date'];
        $prof['isDemoSample'] = (bool) $prof['is_demo_sample'];
        unset($prof['role_category'], $prof['office_location'], $prof['office_phone'], $prof['office_email'], $prof['office_hours'], $prof['show_education'], $prof['show_employment'], $prof['show_experience'], $prof['show_address'], $prof['show_phone'], $prof['show_email'], $prof['approval_status'], $prof['last_approved_date'], $prof['is_demo_sample']);
    }
    unset($prof);

    // 8. Events
    $stmt = $pdo->query("SELECT * FROM events ORDER BY FIELD(category, 'current', 'upcoming', 'completed'), id ASC");
    $events = $stmt->fetchAll();

    // 9. Departments
    $stmt = $pdo->query("SELECT * FROM departments ORDER BY display_order ASC");
    $departments = $stmt->fetchAll();
    foreach ($departments as &$dept) {
        $dept['projectsCount'] = (int) $dept['projects_count'];
        $dept['fundsUsed'] = (float) $dept['funds_used'];
        $dept['expectedCompletion'] = $dept['expected_completion'];
        unset($dept['projects_count'], $dept['funds_used'], $dept['expected_completion']);
    }
    unset($dept);

    // 10. Documents
    $stmt = $pdo->query("SELECT * FROM documents ORDER BY id ASC");
    $documents = $stmt->fetchAll();
    foreach ($documents as &$doc) {
        $doc['uploadDate'] = $doc['upload_date'];
        $doc['fileSize'] = $doc['file_size'];
        $doc['filePath'] = $doc['file_path'];
        unset($doc['upload_date'], $doc['file_size'], $doc['file_path']);
    }
    unset($doc);

    // 11. Schemes
    $stmt = $pdo->query("SELECT * FROM schemes ORDER BY id ASC");
    $schemes = $stmt->fetchAll();
    foreach ($schemes as &$sch) {
        $sch['applicationProcess'] = $sch['application_process'];
        unset($sch['application_process']);
    }
    unset($sch);

    // 12. Gallery
    $stmt = $pdo->query("SELECT * FROM gallery ORDER BY id ASC");
    $gallery = $stmt->fetchAll();
    foreach ($gallery as &$gal) {
        $gal['mediaUrl'] = $gal['media_url'];
        $gal['videoThumb'] = $gal['video_thumb'];
        unset($gal['media_url'], $gal['video_thumb']);
    }
    unset($gal);

    // 13. Complaints & Grievance Timelines
    $currentUser = Auth::user();
    $isStaffOrAdmin = Auth::isStaff();

    $stmt = $pdo->query("SELECT * FROM complaints ORDER BY created_at DESC");
    $complaints = $stmt->fetchAll();

    $stmtTimeline = $pdo->query("SELECT * FROM complaint_timeline ORDER BY id ASC");
    $allTimelines = $stmtTimeline->fetchAll();
    $timelineMap = [];
    foreach ($allTimelines as $tl) {
        $cId = $tl['complaint_id'];
        if (!isset($timelineMap[$cId])) {
            $timelineMap[$cId] = [];
        }
        $timelineMap[$cId][] = [
            'status' => $tl['status'],
            'date' => $tl['date'],
            'changedBy' => $tl['changed_by'],
            'remarks' => $tl['remarks'],
            'evidencePhoto' => $tl['evidence_photo']
        ];
    }

    foreach ($complaints as &$cmp) {
        $cId = $cmp['id'];
        $isOwner = ($currentUser && strtolower($currentUser['email']) === strtolower($cmp['citizen_email']));

        $cmp['citizenEmail'] = $cmp['citizen_email'];
        $cmp['villagerName'] = $cmp['villager_name'];
        $cmp['dateFiled'] = $cmp['date_filed'];
        $cmp['assignedOfficer'] = $cmp['assigned_officer'];
        $cmp['adminRemarks'] = $cmp['admin_remarks'];
        $cmp['resolutionSummary'] = $cmp['resolution_summary'];
        $cmp['resolutionProofPhoto'] = $cmp['resolution_proof_photo'];
        $cmp['citizenConfirmed'] = (bool) $cmp['citizen_confirmed'];
        $cmp['reopenReason'] = $cmp['reopen_reason'];
        $cmp['resolvedDate'] = $cmp['resolved_date'];
        $cmp['resolvedBy'] = $cmp['resolved_by'];
        $cmp['timeline'] = $timelineMap[$cId] ?? [];

        // Apply citizen privacy masking if viewer is not the complaint author or authorized staff
        if (!$isStaffOrAdmin && !$isOwner) {
            $cmp['mobile'] = maskPhoneNumber($cmp['mobile']);
            $cmp['villagerName'] = maskCitizenName($cmp['villagerName']);
            $cmp['isMasked'] = true;
        } else {
            $cmp['isMasked'] = false;
        }

        unset($cmp['citizen_email'], $cmp['villager_name'], $cmp['date_filed'], $cmp['assigned_officer'], $cmp['admin_remarks'], $cmp['resolution_summary'], $cmp['resolution_proof_photo'], $cmp['citizen_confirmed'], $cmp['reopen_reason'], $cmp['resolved_date'], $cmp['resolved_by'], $cmp['created_at'], $cmp['updated_at']);
    }
    unset($cmp);

    // 14. Accounts Roster (Sanitized)
    if ($isStaffOrAdmin) {
        // Staff see complete user records (without passwords)
        $stmt = $pdo->query("SELECT id, role, role_label, name, name_te, email, auth_provider, village, mandal, district, ward, phone, address, contact_preference, email_verified, approval_status, approval_remarks, approved_by, designation_proof, created_at, last_login_at FROM accounts ORDER BY role, name ASC");
    } else {
        // Public sees authorized staff roster for login / transparency
        $stmt = $pdo->query("SELECT id, role, role_label, name, name_te, email, auth_provider, village, mandal, district, ward, phone, approval_status FROM accounts WHERE role IN ('president', 'admin', 'ward_member') ORDER BY role, name ASC");
    }
    $accounts = $stmt->fetchAll();
    foreach ($accounts as &$acc) {
        $acc['roleLabel'] = $acc['role_label'];
        $acc['nameTe'] = $acc['name_te'];
        $acc['authProvider'] = $acc['auth_provider'];
        $acc['contactPreference'] = $acc['contact_preference'] ?? 'in_app';
        $acc['emailVerified'] = (bool) ($acc['email_verified'] ?? 1);
        $acc['approvalStatus'] = $acc['approval_status'];
        $acc['approvalRemarks'] = $acc['approval_remarks'] ?? null;
        $acc['approvedBy'] = $acc['approved_by'] ?? null;
        $acc['createdAt'] = $acc['created_at'] ?? '';
        $acc['lastLoginAt'] = $acc['last_login_at'] ?? null;
        unset($acc['role_label'], $acc['name_te'], $acc['auth_provider'], $acc['contact_preference'], $acc['email_verified'], $acc['approval_status'], $acc['approval_remarks'], $acc['approved_by'], $acc['created_at'], $acc['last_login_at']);
    }
    unset($acc);

    // 15. Notifications (for current user if logged in)
    $notifications = [];
    if ($currentUser) {
        $stmt = $pdo->prepare("SELECT * FROM notifications WHERE LOWER(recipient_email) = LOWER(?) ORDER BY id DESC LIMIT 50");
        $stmt->execute([$currentUser['email']]);
        $notificationsRaw = $stmt->fetchAll();
        foreach ($notificationsRaw as $notif) {
            $notifications[] = [
                'id' => $notif['id'],
                'recipientEmail' => $notif['recipient_email'],
                'grievanceId' => $notif['grievance_id'],
                'title' => $notif['title'],
                'titleTe' => $notif['title_te'],
                'message' => $notif['message'],
                'messageTe' => $notif['message_te'],
                'timestamp' => $notif['timestamp'],
                'read' => (bool) $notif['is_read']
            ];
        }
    }

    // 16. System Audit Log
    $stmt = $pdo->query("SELECT * FROM system_audit_logs ORDER BY id DESC LIMIT 50");
    $auditLogs = $stmt->fetchAll();
    $systemAuditLog = [];
    foreach ($auditLogs as $a) {
        $systemAuditLog[] = [
            'id' => $a['id'],
            'timestamp' => $a['timestamp'],
            'category' => $a['category'],
            'action' => $a['action'],
            'targetId' => $a['target_id'],
            'targetTitle' => $a['target_title'],
            'performedBy' => $a['performed_by'],
            'statusBefore' => $a['status_before'],
            'statusAfter' => $a['status_after'],
            'notes' => $a['notes']
        ];
    }

    // 17. Employment Schemes
    $stmt = $pdo->query("SELECT * FROM employment_schemes");
    $employmentCentralSchemes = $stmt->fetchAll();
    foreach ($employmentCentralSchemes as &$ecs) {
        $ecs['nameTe'] = $ecs['name_te'];
        $ecs['levelCategory'] = $ecs['level_category'];
        $ecs['deliveryThroughAP'] = $ecs['delivery_through_ap'];
        $ecs['whoCanApply'] = $ecs['who_can_apply'];
        $ecs['categoryLabel'] = $ecs['category_label'];
        $ecs['requiredDocuments'] = $ecs['required_documents'];
        $ecs['applicationSteps'] = $ecs['application_steps'];
        $ecs['statusLabel'] = $ecs['status_label'];
        $ecs['officialSource'] = $ecs['official_source'];
        $ecs['sourceUrl'] = $ecs['source_url'];
        $ecs['myschemeUrl'] = $ecs['myscheme_url'];
        $ecs['lastVerified'] = $ecs['last_verified'];
        $ecs['verifiedBy'] = $ecs['verified_by'];
        unset($ecs['name_te'], $ecs['level_category'], $ecs['delivery_through_ap'], $ecs['who_can_apply'], $ecs['category_label'], $ecs['required_documents'], $ecs['application_steps'], $ecs['status_label'], $ecs['official_source'], $ecs['source_url'], $ecs['myscheme_url'], $ecs['last_verified'], $ecs['verified_by']);
    }
    unset($ecs);

    $stmt = $pdo->query("SELECT * FROM local_opportunities ORDER BY id ASC");
    $localOpportunities = $stmt->fetchAll();
    foreach ($localOpportunities as &$lo) {
        $lo['titleTe'] = $lo['title_te'];
        $lo['targetAudience'] = explode(', ', $lo['target_audience']);
        $lo['howToApply'] = $lo['how_to_apply'];
        $lo['officialSource'] = $lo['official_source'];
        $lo['sourceUrl'] = $lo['source_url'];
        $lo['lastDate'] = $lo['last_date'];
        unset($lo['title_te'], $lo['how_to_apply'], $lo['official_source'], $lo['source_url'], $lo['last_date']);
    }
    unset($lo);

    // Assembly
    $payload = [
        'mandal' => 'Parchuru',
        'district' => 'Bapatla (Prakasam)',
        'state' => 'Andhra Pradesh',
        'pincode' => '523169',
        'villages' => [
            'Parchuru (Headquarters)',
            'Cherukur',
            'Adusumalli',
            'Nagandla',
            'Upputuru',
            'Bodavada',
            'Veerannapalem',
            'Ramanayapalem'
        ],
        'defaultVillage' => 'Parchuru (Headquarters)',
        'wardsCount' => 14,
        'announcements' => $announcements,
        'meetings' => $meetings,
        'funds' => $funds,
        'projects' => $projects,
        'taxes' => $taxes,
        'members' => $members,
        'memberProfiles' => $memberProfiles,
        'events' => $events,
        'departments' => $departments,
        'documents' => $documents,
        'schemes' => $schemes,
        'gallery' => $gallery,
        'complaints' => $complaints,
        'accounts' => $accounts,
        'notifications' => $notifications,
        'systemAuditLog' => $systemAuditLog,
        'employmentCentralSchemes' => $employmentCentralSchemes,
        'localOpportunities' => $localOpportunities,
        'currentUser' => $currentUser,
        'csrfToken' => getCsrfToken()
    ];

    jsonSuccess($payload, 'Bootstrap data loaded successfully from MySQL.');

} catch (Throwable $e) {
    error_log("Bootstrap API failure: " . $e->getMessage());
    jsonError("Database query failed: " . $e->getMessage(), 500);
}
