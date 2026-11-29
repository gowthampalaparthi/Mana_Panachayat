<?php
/**
 * OUR VILLAGE PANCHAYAT - FUNDS & ACCOUNTS LEDGER API
 */

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/helpers.php';
require_once __DIR__ . '/../includes/auth.php';

setSecurityHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$pdo = Database::getConnection();

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM funds_transactions ORDER BY year DESC, month DESC, id DESC");
    $txs = $stmt->fetchAll();
    $received = 0;
    $expenditure = 0;
    foreach ($txs as &$t) {
        $t['amount'] = (float) $t['amount'];
        if ($t['type'] === 'received') {
            $received += $t['amount'];
        } else {
            $expenditure += $t['amount'];
        }
    }
    jsonSuccess([
        'receivedTotal' => $received,
        'expenditureTotal' => $expenditure,
        'transactions' => $txs
    ]);
}

if ($method === 'POST') {
    Auth::requireRole('admin', 'president');

    $input = getJsonInput();
    $type = ($input['type'] === 'expenditure') ? 'expenditure' : 'received';
    $amount = (float) ($input['amount'] ?? 0);
    $category = sanitizeString($input['category'] ?? '', 150);
    $department = sanitizeString($input['department'] ?? 'General Administration', 150);
    $source = sanitizeString($input['source'] ?? '', 255);
    $reason = sanitizeString($input['reason'] ?? '', 1000);

    if ($amount <= 0) {
        jsonError('Transaction amount must be greater than zero.', 422);
    }
    if (empty($category)) {
        jsonError('Category is required.', 422);
    }
    if (empty($reason)) {
        jsonError('Description / reason is required.', 422);
    }

    $id = 'tx-' . time() . '-' . rand(10, 99);
    $now = date('d/m/Y h:i A');
    $year = (int) date('Y');
    $month = (int) date('n');

    try {
        $stmt = $pdo->prepare("
            INSERT INTO funds_transactions (id, type, amount, year, month, date, category, department, source, reason)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$id, $type, $amount, $year, $month, $now, $category, $department, $source, $reason]);

        $user = Auth::user();
        logAudit($pdo, 'FINANCIAL_TRANSACTION', "Recorded {$type} of ₹{$amount}", $id, $category, $user['name'], 'None', 'Recorded', $reason);

        jsonSuccess([
            'id' => $id,
            'type' => $type,
            'amount' => $amount,
            'date' => $now
        ], 'Financial transaction recorded in ledger.');

    } catch (Throwable $e) {
        error_log("Funds insert error: " . $e->getMessage());
        jsonError("Failed to record transaction: " . $e->getMessage(), 500);
    }
}

jsonError('Method Not Allowed', 405);
