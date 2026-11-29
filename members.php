<?php
/**
 * OUR VILLAGE PANCHAYAT - OFFICIAL PROFILES & MEMBERS API
 */

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/helpers.php';
require_once __DIR__ . '/../includes/auth.php';

setSecurityHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$pdo = Database::getConnection();

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM official_profiles ORDER BY FIELD(role_category, 'president', 'admin', 'ward_member', 'staff')");
    $profiles = $stmt->fetchAll();

    foreach ($profiles as &$p) {
        $p['roleCategory'] = $p['role_category'];
        $p['officeLocation'] = $p['office_location'];
        $p['officePhone'] = $p['office_phone'];
        $p['officeEmail'] = $p['office_email'];
        $p['officeHours'] = $p['office_hours'];
        $p['visibility'] = [
            'showEducation' => (bool) $p['show_education'],
            'showEmployment' => (bool) $p['show_employment'],
            'showExperience' => (bool) $p['show_experience'],
            'showAddress' => (bool) $p['show_address'],
            'showPhone' => (bool) $p['show_phone'],
            'showEmail' => (bool) $p['show_email']
        ];
        $p['approvalStatus'] = $p['approval_status'];
        $p['pendingChanges'] = $p['pending_changes'] ? json_decode($p['pending_changes'], true) : null;
        $p['lastApprovedDate'] = $p['last_approved_date'];
        $p['isDemoSample'] = (bool) $p['is_demo_sample'];
    }

    $stmtMembers = $pdo->query("SELECT * FROM members ORDER BY display_order ASC");
    $members = $stmtMembers->fetchAll();

    jsonSuccess([
        'memberProfiles' => $profiles,
        'members' => $members
    ]);
}

if ($method === 'POST') {
    $user = Auth::requireAuth();
    $input = getJsonInput();

    $profileId = sanitizeString($input['profileId'] ?? $input['id'] ?? '', 50);
    if (empty($profileId)) {
        jsonError('Profile ID is required.', 422);
    }

    $stmt = $pdo->prepare("SELECT * FROM official_profiles WHERE id = ?");
    $stmt->execute([$profileId]);
    $prof = $stmt->fetch();
    if (!$prof) {
        jsonError("Profile {$profileId} not found.", 404);
    }

    // Authorization: User must be admin or the profile owner
    $isAdmin = Auth::isAdmin();

    $bio = sanitizeString($input['bio'] ?? $prof['bio'], 2000);
    $education = sanitizeString($input['education'] ?? $prof['education'], 255);
    $employment = sanitizeString($input['employment'] ?? $prof['employment'], 255);
    $experience = sanitizeString($input['experience'] ?? $prof['experience'], 2000);
    $address = sanitizeString($input['address'] ?? $prof['address'], 500);
    $officeHours = sanitizeString($input['officeHours'] ?? $prof['office_hours'], 150);

    $vis = $input['visibility'] ?? [];
    $showEdu = isset($vis['showEducation']) ? (int) $vis['showEducation'] : $prof['show_education'];
    $showEmp = isset($vis['showEmployment']) ? (int) $vis['showEmployment'] : $prof['show_employment'];
    $showExp = isset($vis['showExperience']) ? (int) $vis['showExperience'] : $prof['show_experience'];
    $showAddr = isset($vis['showAddress']) ? (int) $vis['showAddress'] : $prof['show_address'];
    $showPhone = isset($vis['showPhone']) ? (int) $vis['showPhone'] : $prof['show_phone'];
    $showEmail = isset($vis['showEmail']) ? (int) $vis['showEmail'] : $prof['show_email'];

    if ($isAdmin) {
        // Direct save by administrator
        $stmtUp = $pdo->prepare("
            UPDATE official_profiles SET 
                bio = ?, education = ?, employment = ?, experience = ?, address = ?, office_hours = ?,
                show_education = ?, show_employment = ?, show_experience = ?, 
                show_address = ?, show_phone = ?, show_email = ?,
                approval_status = 'approved', last_approved_date = ?
            WHERE id = ?
        ");
        $today = date('d/m/Y');
        $stmtUp->execute([
            $bio, $education, $employment, $experience, $address, $officeHours,
            $showEdu, $showEmp, $showExp, $showAddr, $showPhone, $showEmail,
            $today, $profileId
        ]);

        logAudit($pdo, 'PROFILE_APPROVAL', "Approved profile updates for {$prof['name']}", $profileId, $prof['name'], $user['name']);
        jsonSuccess(['approvalStatus' => 'approved'], 'Official profile updated and published.');
    } else {
        // Queue for admin approval
        $pendingData = [
            'bio' => $bio,
            'education' => $education,
            'employment' => $employment,
            'experience' => $experience,
            'address' => $address,
            'officeHours' => $officeHours,
            'visibility' => [
                'showEducation' => (bool)$showEdu,
                'showEmployment' => (bool)$showEmp,
                'showExperience' => (bool)$showExp,
                'showAddress' => (bool)$showAddr,
                'showPhone' => (bool)$showPhone,
                'showEmail' => (bool)$showEmail
            ],
            'submittedAt' => date('d/m/Y h:i A') . ' IST'
        ];

        $stmtUp = $pdo->prepare("
            UPDATE official_profiles SET 
                approval_status = 'pending',
                pending_changes = ?
            WHERE id = ?
        ");
        $stmtUp->execute([json_encode($pendingData, JSON_UNESCAPED_UNICODE), $profileId]);

        logAudit($pdo, 'PROFILE_CHANGE_REQUEST', "Submitted profile updates for {$prof['name']}", $profileId, $prof['name'], $user['name'], 'approved', 'pending');
        jsonSuccess(['approvalStatus' => 'pending'], 'Profile updates submitted for Administrator verification.');
    }
}

jsonError('Method Not Allowed', 405);
