<?php
/**
 * OUR VILLAGE PANCHAYAT - NOTIFICATIONS API
 */

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/helpers.php';
require_once __DIR__ . '/../includes/auth.php';

setSecurityHeaders();

$method = $_SERVER['REQUEST_METHOD'];
$pdo = Database::getConnection();
$user = Auth::requireAuth();

if ($method === 'GET') {
    $stmt = $pdo->prepare("SELECT * FROM notifications WHERE LOWER(recipient_email) = LOWER(?) ORDER BY id DESC LIMIT 50");
    $stmt->execute([$user['email']]);
    $notifications = [];
    foreach ($stmt->fetchAll() as $n) {
        $notifications[] = [
            'id' => $n['id'],
            'recipientEmail' => $n['recipient_email'],
            'grievanceId' => $n['grievance_id'],
            'title' => $n['title'],
            'titleTe' => $n['title_te'],
            'message' => $n['message'],
            'messageTe' => $n['message_te'],
            'timestamp' => $n['timestamp'],
            'read' => (bool)$n['is_read']
        ];
    }
    jsonSuccess(['notifications' => $notifications]);
}

if ($method === 'POST') {
    $input = getJsonInput();
    $id = sanitizeString($input['id'] ?? '', 50);

    if (!empty($id)) {
        $up = $pdo->prepare("UPDATE notifications SET is_read = 1 WHERE id = ? AND LOWER(recipient_email) = LOWER(?)");
        $up->execute([$id, $user['email']]);
    } else {
        $up = $pdo->prepare("UPDATE notifications SET is_read = 1 WHERE LOWER(recipient_email) = LOWER(?)");
        $up->execute([$user['email']]);
    }
    jsonSuccess([], 'Notification status updated.');
}

jsonError('Method Not Allowed', 405);
