<?php
/**
 * OUR VILLAGE PANCHAYAT - TAXES API
 */

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/helpers.php';
require_once __DIR__ . '/../includes/auth.php';

setSecurityHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$pdo = Database::getConnection();

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM taxes");
    $taxes = [];
    foreach ($stmt->fetchAll() as $t) {
        $taxes[$t['tax_type']] = [
            'totalTarget' => (float)$t['total_target'],
            'collectedAmount' => (float)$t['collected_amount'],
            'pendingAmount' => (float)$t['pending_amount'],
            'householdsTotal' => (int)$t['households_total'],
            'householdsPaid' => (int)$t['households_paid'],
            'householdsPending' => (int)$t['households_pending'],
            'lastUpdated' => $t['last_updated']
        ];
    }
    jsonSuccess(['taxes' => $taxes]);
}

if ($method === 'POST') {
    Auth::requireRole('admin', 'president');
    $input = getJsonInput();

    $taxType = sanitizeString($input['taxType'] ?? '', 50);
    $collected = (float)($input['collectedAmount'] ?? 0);
    $householdsPaid = (int)($input['householdsPaid'] ?? 0);

    if (!in_array($taxType, ['houseTax', 'waterTax'])) {
        jsonError('Invalid tax type.', 422);
    }

    $stmt = $pdo->prepare("SELECT * FROM taxes WHERE tax_type = ?");
    $stmt->execute([$taxType]);
    $curr = $stmt->fetch();
    if (!$curr) {
        jsonError('Tax type record not found.', 404);
    }

    $total = (float)$curr['total_target'];
    $pending = max(0, $total - $collected);
    $totalHh = (int)$curr['households_total'];
    $pendingHh = max(0, $totalHh - $householdsPaid);
    $today = date('d/m/Y');

    $up = $pdo->prepare("
        UPDATE taxes SET 
            collected_amount = ?, pending_amount = ?, 
            households_paid = ?, households_pending = ?, 
            last_updated = ?
        WHERE tax_type = ?
    ");
    $up->execute([$collected, $pending, $householdsPaid, $pendingHh, $today, $taxType]);

    $user = Auth::user();
    logAudit($pdo, 'TAX_UPDATE', "Updated {$taxType} collection", $taxType, $taxType, $user['name']);

    jsonSuccess([], "Tax record updated successfully.");
}

jsonError('Method Not Allowed', 405);
