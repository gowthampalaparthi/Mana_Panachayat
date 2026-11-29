<?php
/**
 * OUR VILLAGE PANCHAYAT - DEVELOPMENT & INFRASTRUCTURE PROJECTS API
 */

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/helpers.php';
require_once __DIR__ . '/../includes/auth.php';

setSecurityHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$pdo = Database::getConnection();

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM projects ORDER BY FIELD(status, 'ongoing', 'upcoming', 'completed', 'cancelled'), id ASC");
    $projects = $stmt->fetchAll();
    foreach ($projects as &$prj) {
        $prj['fundsGranted'] = (float) $prj['funds_granted'];
        $prj['progress'] = (int) $prj['progress'];
        $prj['dateGranted'] = $prj['date_granted'];
        $prj['expectedCompletion'] = $prj['expected_completion'];
    }
    jsonSuccess(['projects' => $projects]);
}

if ($method === 'POST') {
    Auth::requireRole('admin', 'president');

    $input = getJsonInput();
    $id = sanitizeString($input['id'] ?? '', 50);
    $name = sanitizeString($input['name'] ?? '', 255);
    $status = in_array($input['status'] ?? '', ['ongoing', 'upcoming', 'completed', 'cancelled']) ? $input['status'] : 'ongoing';
    $description = sanitizeString($input['description'] ?? '', 2000);
    $contractor = sanitizeString($input['contractor'] ?? '', 255);
    $dateGranted = sanitizeString($input['dateGranted'] ?? date('d/m/Y'), 50);
    $expectedCompletion = sanitizeString($input['expectedCompletion'] ?? '', 50);
    $fundsGranted = (float) ($input['fundsGranted'] ?? 0);
    $department = sanitizeString($input['department'] ?? 'Roads and Infrastructure', 150);
    $progress = max(0, min(100, (int) ($input['progress'] ?? 0)));
    $location = sanitizeString($input['location'] ?? '', 255);
    $photo = !empty($input['photo']) ? sanitizeString($input['photo'], 1000) : null;

    if (empty($name)) {
        jsonError('Project name is required.', 422);
    }

    $user = Auth::user();

    if (!empty($id)) {
        // Update existing
        $stmt = $pdo->prepare("
            UPDATE projects SET 
                name = ?, status = ?, description = ?, contractor = ?, 
                date_granted = ?, expected_completion = ?, funds_granted = ?, 
                department = ?, progress = ?, location = ?, photo = COALESCE(?, photo)
            WHERE id = ?
        ");
        $stmt->execute([
            $name, $status, $description, $contractor,
            $dateGranted, $expectedCompletion, $fundsGranted,
            $department, $progress, $location, $photo, $id
        ]);

        logAudit($pdo, 'PROJECT_UPDATE', "Updated project {$name}", $id, $name, $user['name'], '', $status);
        jsonSuccess(['id' => $id], 'Project updated successfully.');
    } else {
        // Insert new
        $newId = 'prj-' . time() . '-' . rand(10, 99);
        $stmt = $pdo->prepare("
            INSERT INTO projects 
            (id, name, status, description, contractor, date_granted, expected_completion, funds_granted, department, progress, location, photo)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $newId, $name, $status, $description, $contractor,
            $dateGranted, $expectedCompletion, $fundsGranted,
            $department, $progress, $location, $photo
        ]);

        logAudit($pdo, 'PROJECT_CREATE', "Created project {$name}", $newId, $name, $user['name'], 'None', $status);
        jsonSuccess(['id' => $newId], 'Project created successfully.');
    }
}

jsonError('Method Not Allowed', 405);
