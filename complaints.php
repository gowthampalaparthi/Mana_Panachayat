<?php
/**
 * OUR VILLAGE PANCHAYAT - CITIZEN GRIEVANCE REDRESSAL API
 * 
 * Handles complaint filing, tracking, status progression, resolution evidence,
 * and privacy-preserving masking using MySQL and PDO prepared statements.
 */

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/helpers.php';
require_once __DIR__ . '/../includes/auth.php';

setSecurityHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$pdo = Database::getConnection();
$currentUser = Auth::user();
$isStaffOrAdmin = Auth::isStaff();

// --- 1. GET: Fetch List or Track Specific Grievance ---
if ($method === 'GET') {
    $trackId = sanitizeString($_GET['id'] ?? '', 50);

    if (!empty($trackId)) {
        // Track specific grievance
        $stmt = $pdo->prepare("SELECT * FROM complaints WHERE LOWER(id) = LOWER(?) LIMIT 1");
        $stmt->execute([$trackId]);
        $cmp = $stmt->fetch();

        if (!$cmp) {
            jsonError("Grievance tracking ID '{$trackId}' was not found in the public register.", 404);
        }

        // Fetch timeline
        $stmtTimeline = $pdo->prepare("SELECT status, date, changed_by, remarks, evidence_photo FROM complaint_timeline WHERE complaint_id = ? ORDER BY id ASC");
        $stmtTimeline->execute([$cmp['id']]);
        $cmp['timeline'] = array_map(function($tl) {
            return [
                'status' => $tl['status'],
                'date' => $tl['date'],
                'changedBy' => $tl['changed_by'],
                'remarks' => $tl['remarks'],
                'evidencePhoto' => $tl['evidence_photo']
            ];
        }, $stmtTimeline->fetchAll());

        $isOwner = ($currentUser && strtolower($currentUser['email']) === strtolower($cmp['citizen_email']));

        // CamelCase mappings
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

        if (!$isStaffOrAdmin && !$isOwner) {
            $cmp['mobile'] = maskPhoneNumber($cmp['mobile']);
            $cmp['villagerName'] = maskCitizenName($cmp['villagerName']);
            $cmp['isMasked'] = true;
        } else {
            $cmp['isMasked'] = false;
        }

        jsonSuccess(['complaint' => $cmp], 'Grievance record retrieved.');
    }

    // List all complaints with optional filter
    $wardFilter = sanitizeString($_GET['ward'] ?? '', 50);
    $categoryFilter = sanitizeString($_GET['category'] ?? '', 100);

    $sql = "SELECT * FROM complaints WHERE 1=1";
    $params = [];
    if (!empty($wardFilter)) {
        $sql .= " AND ward = ?";
        $params[] = $wardFilter;
    }
    if (!empty($categoryFilter)) {
        $sql .= " AND category = ?";
        $params[] = $categoryFilter;
    }
    $sql .= " ORDER BY created_at DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $complaints = $stmt->fetchAll();

    foreach ($complaints as &$c) {
        $isOwner = ($currentUser && strtolower($currentUser['email']) === strtolower($c['citizen_email']));
        if (!$isStaffOrAdmin && !$isOwner) {
            $c['mobile'] = maskPhoneNumber($c['mobile']);
            $c['villager_name'] = maskCitizenName($c['villager_name']);
        }
    }
    unset($c);

    jsonSuccess(['complaints' => $complaints]);
}

// All mutating actions require POST
if ($method !== 'POST') {
    jsonError('Method Not Allowed', 405);
}

$input = getJsonInput();
$action = sanitizeString($_GET['action'] ?? $input['action'] ?? 'submit', 30);

// --- 2. POST (action=submit or create): Submit New Grievance ---
if ($action === 'submit' || $action === 'create') {
    $villagerName = sanitizeString($input['villagerName'] ?? $input['name'] ?? '', 150);
    $mobile = preg_replace('/[^\d]/', '', $input['mobile'] ?? $input['phone'] ?? '');
    $village = sanitizeString($input['village'] ?? 'Parchuru (Headquarters)', 100);
    $mandal = sanitizeString($input['mandal'] ?? 'Parchuru', 100);
    $district = sanitizeString($input['district'] ?? 'Bapatla', 100);
    $ward = sanitizeString($input['ward'] ?? '', 50);
    $category = sanitizeString($input['category'] ?? '', 150);
    $description = sanitizeString($input['description'] ?? '', 2000);
    $location = sanitizeString($input['location'] ?? '', 255);
    $photo = !empty($input['photo']) ? sanitizeString($input['photo'], 1000) : null;
    $citizenEmail = $currentUser ? $currentUser['email'] : sanitizeString($input['citizenEmail'] ?? $input['email'] ?? 'citizen.public@ap.gov.in', 150);

    // Server-side validation
    if (empty($villagerName) || mb_strlen($villagerName) < 3) {
        jsonError('Please provide your full name (minimum 3 characters).', 422);
    }
    if (!isValidPhone($mobile)) {
        jsonError('Please provide a valid 10-digit mobile number for grievance SMS notifications.', 422);
    }
    if (empty($ward)) {
        jsonError('Please select the relevant Ward Number.', 422);
    }
    if (empty($category)) {
        jsonError('Please choose the grievance category.', 422);
    }
    if (empty($description) || mb_strlen($description) < 10) {
        jsonError('Please describe your civic issue in sufficient detail (minimum 10 characters).', 422);
    }
    if (empty($location)) {
        jsonError('Please provide the physical location / landmark of the problem.', 422);
    }

    // Generate unique standard complaint tracking ID: GRV-2026-XXXX
    $randNum = rand(1000, 9999);
    $id = 'GRV-' . date('Y') . '-' . $randNum;

    // Check collision
    $chkStmt = $pdo->prepare("SELECT id FROM complaints WHERE id = ?");
    $chkStmt->execute([$id]);
    if ($chkStmt->fetch()) {
        $id = 'GRV-' . date('Y') . '-' . rand(10000, 99999);
    }

    $dateFiled = date('d/m/Y');
    $status = 'Submitted';

    try {
        $stmt = $pdo->prepare("
            INSERT INTO complaints 
            (id, citizen_email, villager_name, mobile, village, mandal, district, ward, category, description, location, photo, date_filed, status, citizen_confirmed, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NOW())
        ");
        $stmt->execute([
            $id,
            $citizenEmail,
            $villagerName,
            $mobile,
            $village,
            $mandal,
            $district,
            $ward,
            $category,
            $description,
            $location,
            $photo,
            $dateFiled,
            $status
        ]);

        // Add initial timeline
        $tlStmt = $pdo->prepare("
            INSERT INTO complaint_timeline 
            (complaint_id, status, date, changed_by, remarks, evidence_photo)
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        $nowFormatted = date('d/m/Y, h:i A') . ' IST';
        $tlStmt->execute([
            $id,
            $status,
            $nowFormatted,
            $villagerName . ' (Citizen)',
            'Grievance registered via Village Portal with location details.',
            $photo
        ]);

        // Log audit
        logAudit($pdo, 'GRIEVANCE_SUBMISSION', 'Grievance Filed', $id, "{$category} ({$ward})", $villagerName, 'None', 'Submitted', $location);

        // Queue in-app notification for admin/ward member
        $notifId = 'notif-' . time() . '-' . rand(10, 99);
        $notifStmt = $pdo->prepare("
            INSERT INTO notifications 
            (id, recipient_email, grievance_id, title, title_te, message, message_te, timestamp, is_read)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)
        ");
        $notifStmt->execute([
            $notifId,
            'admin.sec.demo@gmail.com',
            $id,
            "New Grievance Registered: {$id}",
            "కొత్త ఫిర్యాదు నమోదైంది: {$id}",
            "New grievance filed for {$category} in {$ward}: {$description}",
            "{$ward} లో {$category} గురించి కొత్త ఫిర్యాదు నమోదైంది: {$description}",
            $nowFormatted
        ]);

        jsonSuccess([
            'id' => $id,
            'trackingNumber' => $id,
            'status' => $status,
            'dateFiled' => $dateFiled,
            'message' => "Grievance registered successfully! Your tracking reference is {$id}."
        ], "Grievance {$id} created.");

    } catch (Throwable $e) {
        error_log("Complaint submission error: " . $e->getMessage());
        jsonError('Failed to record grievance: ' . $e->getMessage(), 500);
    }
}

// --- 3. POST (action=update_status): Staff Updates Grievance Lifecycle ---
if ($action === 'update_status') {
    Auth::requireRole('admin', 'ward_member', 'president');

    $complaintId = sanitizeString($input['id'] ?? '', 50);
    $newStatus = sanitizeString($input['status'] ?? '', 50);
    $officer = sanitizeString($input['assignedOfficer'] ?? '', 150);
    $remarks = sanitizeString($input['adminRemarks'] ?? '', 1000);
    $resolutionSummary = sanitizeString($input['resolutionSummary'] ?? '', 1000);
    $proofPhoto = !empty($input['resolutionProofPhoto']) ? sanitizeString($input['resolutionProofPhoto'], 1000) : null;

    if (empty($complaintId)) {
        jsonError('Complaint ID is required.', 422);
    }

    $allowedStatuses = ['Submitted', 'Acknowledged', 'Action Taken / In Progress', 'Resolved', 'Reopened'];
    if (!in_array($newStatus, $allowedStatuses, true)) {
        jsonError("Invalid status '{$newStatus}'. Allowed values: " . implode(', ', $allowedStatuses), 422);
    }

    $stmt = $pdo->prepare("SELECT * FROM complaints WHERE id = ?");
    $stmt->execute([$complaintId]);
    $cmp = $stmt->fetch();
    if (!$cmp) {
        jsonError("Complaint '{$complaintId}' not found.", 404);
    }

    $staff = Auth::user();
    $nowFormatted = date('d/m/Y, h:i A') . ' IST';
    $resolvedDate = ($newStatus === 'Resolved') ? $nowFormatted : $cmp['resolved_date'];
    $resolvedBy = ($newStatus === 'Resolved') ? "{$staff['name']} ({$staff['roleLabel']})" : $cmp['resolved_by'];

    try {
        $upStmt = $pdo->prepare("
            UPDATE complaints SET 
                status = ?,
                assigned_officer = COALESCE(NULLIF(?, ''), assigned_officer),
                admin_remarks = COALESCE(NULLIF(?, ''), admin_remarks),
                resolution_summary = COALESCE(NULLIF(?, ''), resolution_summary),
                resolution_proof_photo = COALESCE(NULLIF(?, ''), resolution_proof_photo),
                resolved_date = ?,
                resolved_by = ?
            WHERE id = ?
        ");
        $upStmt->execute([
            $newStatus,
            $officer,
            $remarks,
            $resolutionSummary,
            $proofPhoto,
            $resolvedDate,
            $resolvedBy,
            $complaintId
        ]);

        // Insert timeline record
        $tlStmt = $pdo->prepare("
            INSERT INTO complaint_timeline 
            (complaint_id, status, date, changed_by, remarks, evidence_photo)
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        $tlStmt->execute([
            $complaintId,
            $newStatus,
            $nowFormatted,
            "{$staff['name']} ({$staff['roleLabel']})",
            $remarks ?: "Status progressed to {$newStatus}.",
            $proofPhoto
        ]);

        // Log audit
        logAudit($pdo, 'GRIEVANCE_STATUS_UPDATE', "Status updated to {$newStatus}", $complaintId, $cmp['category'], $staff['name'], $cmp['status'], $newStatus, $remarks);

        // Notify citizen
        if (!empty($cmp['citizen_email'])) {
            $notifId = 'notif-' . time() . '-' . rand(10, 99);
            $notifStmt = $pdo->prepare("
                INSERT INTO notifications 
                (id, recipient_email, grievance_id, title, title_te, message, message_te, timestamp, is_read)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)
            ");
            $notifStmt->execute([
                $notifId,
                $cmp['citizen_email'],
                $complaintId,
                "Grievance Status: {$newStatus}",
                "ఫిర్యాదు స్థితి నవీకరణ: {$newStatus}",
                "Your grievance {$complaintId} has been updated to {$newStatus}. Remarks: {$remarks}",
                "మీ ఫిర్యాదు {$complaintId} స్థితి {$newStatus} కు మారింది.",
                $nowFormatted
            ]);
        }

        jsonSuccess([
            'id' => $complaintId,
            'status' => $newStatus,
            'updatedAt' => $nowFormatted
        ], "Grievance {$complaintId} status updated to '{$newStatus}'.");

    } catch (Throwable $e) {
        error_log("Grievance status update error: " . $e->getMessage());
        jsonError("Failed to update status: " . $e->getMessage(), 500);
    }
}

// --- 4. POST (action=reopen): Citizen Reopens Grievance ---
if ($action === 'reopen') {
    $complaintId = sanitizeString($input['id'] ?? '', 50);
    $reopenReason = sanitizeString($input['reopenReason'] ?? '', 1000);

    if (empty($complaintId)) {
        jsonError('Complaint ID is required.', 422);
    }
    if (empty($reopenReason) || mb_strlen($reopenReason) < 10) {
        jsonError('Please state a clear reason for reopening (minimum 10 characters).', 422);
    }

    $stmt = $pdo->prepare("SELECT * FROM complaints WHERE id = ?");
    $stmt->execute([$complaintId]);
    $cmp = $stmt->fetch();
    if (!$cmp) {
        jsonError("Grievance {$complaintId} not found.", 404);
    }

    $nowFormatted = date('d/m/Y, h:i A') . ' IST';
    $actorName = $currentUser ? $currentUser['name'] : $cmp['villager_name'];

    try {
        $upStmt = $pdo->prepare("
            UPDATE complaints SET 
                status = 'Reopened',
                reopen_reason = ?,
                citizen_confirmed = 0
            WHERE id = ?
        ");
        $upStmt->execute([$reopenReason, $complaintId]);

        $tlStmt = $pdo->prepare("
            INSERT INTO complaint_timeline 
            (complaint_id, status, date, changed_by, remarks)
            VALUES (?, 'Reopened', ?, ?, ?)
        ");
        $tlStmt->execute([
            $complaintId,
            $nowFormatted,
            "{$actorName} (Citizen)",
            "Citizen reopened grievance. Reason: {$reopenReason}"
        ]);

        logAudit($pdo, 'GRIEVANCE_REOPENED', 'Grievance Reopened', $complaintId, $cmp['category'], $actorName, $cmp['status'], 'Reopened', $reopenReason);

        jsonSuccess([
            'id' => $complaintId,
            'status' => 'Reopened'
        ], 'Grievance has been reopened for administrative review.');

    } catch (Throwable $e) {
        error_log("Reopen error: " . $e->getMessage());
        jsonError("Failed to reopen grievance: " . $e->getMessage(), 500);
    }
}

// --- 5. POST (action=confirm): Citizen Confirms Resolution ---
if ($action === 'confirm') {
    $complaintId = sanitizeString($input['id'] ?? '', 50);

    if (empty($complaintId)) {
        jsonError('Complaint ID is required.', 422);
    }

    $stmt = $pdo->prepare("SELECT * FROM complaints WHERE id = ?");
    $stmt->execute([$complaintId]);
    $cmp = $stmt->fetch();
    if (!$cmp) {
        jsonError("Grievance {$complaintId} not found.", 404);
    }

    $nowFormatted = date('d/m/Y, h:i A') . ' IST';
    $actorName = $currentUser ? $currentUser['name'] : $cmp['villager_name'];

    try {
        $upStmt = $pdo->prepare("UPDATE complaints SET citizen_confirmed = 1 WHERE id = ?");
        $upStmt->execute([$complaintId]);

        $tlStmt = $pdo->prepare("
            INSERT INTO complaint_timeline 
            (complaint_id, status, date, changed_by, remarks)
            VALUES (?, 'Resolved', ?, ?, 'Citizen inspected and confirmed satisfactory resolution.')
        ");
        $tlStmt->execute([$complaintId, $nowFormatted, "{$actorName} (Citizen)"]);

        logAudit($pdo, 'GRIEVANCE_CONFIRMED', 'Resolution Confirmed by Citizen', $complaintId, $cmp['category'], $actorName, 'Resolved', 'Resolved (Confirmed)');

        jsonSuccess([
            'id' => $complaintId,
            'citizenConfirmed' => true
        ], 'Resolution confirmed. Thank you for your feedback!');

    } catch (Throwable $e) {
        error_log("Confirm error: " . $e->getMessage());
        jsonError("Failed to confirm resolution: " . $e->getMessage(), 500);
    }
}

jsonError('Invalid action specified', 400);
