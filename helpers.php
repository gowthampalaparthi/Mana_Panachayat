<?php
/**
 * OUR VILLAGE PANCHAYAT - COMMON SECURITY & DATA HELPERS
 * 
 * Provides XSS prevention, server-side validation, CSRF verification,
 * privacy masking for citizen protection, and uniform JSON responses.
 */

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

/**
 * Send uniform JSON HTTP response and terminate script
 */
function jsonResponse(array $data, int $statusCode = 200): void {
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * Send JSON error response
 */
function jsonError(string $message, int $statusCode = 400, array $extra = []): void {
    jsonResponse(array_merge([
        'success' => false,
        'error' => $message
    ], $extra), $statusCode);
}

/**
 * Send JSON success response
 */
function jsonSuccess(array $payload = [], string $message = 'Success'): void {
    jsonResponse(array_merge([
        'success' => true,
        'message' => $message
    ], $payload), 200);
}

/**
 * Safe HTML escaping against XSS
 */
function e(?string $str): string {
    if ($str === null) return '';
    return htmlspecialchars($str, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

/**
 * Trim and sanitize string input
 */
function sanitizeString(?string $str, int $maxLength = 1000): string {
    if ($str === null) return '';
    $clean = trim(strip_tags($str));
    return mb_substr($clean, 0, $maxLength, 'UTF-8');
}

/**
 * Validate Indian phone number (10 digits, starting with 6, 7, 8, or 9)
 */
function isValidPhone(string $phone): bool {
    $clean = preg_replace('/[^\d]/', '', $phone);
    return (bool) preg_match('/^[6-9]\d{9}$/', $clean);
}

/**
 * Validate email address format
 */
function isValidEmail(string $email): bool {
    return (bool) filter_var(trim($email), FILTER_VALIDATE_EMAIL);
}

/**
 * Mask citizen phone number for public transparency privacy:
 * Example: '9848011223' -> '98******23'
 */
function maskPhoneNumber(string $phone): string {
    $clean = preg_replace('/[^\d]/', '', $phone);
    if (strlen($clean) === 10) {
        return substr($clean, 0, 2) . '******' . substr($clean, -2);
    }
    if (strlen($clean) > 4) {
        return substr($clean, 0, 2) . str_repeat('*', strlen($clean) - 4) . substr($clean, -2);
    }
    return '**********';
}

/**
 * Mask citizen name for public transparency privacy:
 * Example: 'Sri G. Venkateswarlu' -> 'Sri G. V*********'
 */
function maskCitizenName(string $name): string {
    $trimmed = trim($name);
    if (empty($trimmed)) return 'Anonymous Villager';
    $parts = explode(' ', $trimmed);
    $lastPart = array_pop($parts);
    if (mb_strlen($lastPart) > 1) {
        $maskedLast = mb_substr($lastPart, 0, 1) . str_repeat('*', max(3, mb_strlen($lastPart) - 1));
    } else {
        $maskedLast = '*';
    }
    $parts[] = $maskedLast;
    return implode(' ', $parts);
}

/**
 * Get or create CSRF token
 */
function getCsrfToken(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/**
 * Verify CSRF token from header or request body
 */
function verifyCsrfToken(?string $token): bool {
    if (empty($_SESSION['csrf_token'])) return false;
    if (empty($token)) {
        $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? null;
    }
    return is_string($token) && hash_equals($_SESSION['csrf_token'], $token);
}

/**
 * Enforce CSRF protection on mutating requests
 */
function requireCsrf(): void {
    $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? $_POST['csrf_token'] ?? null;
    if (!$token) {
        // Try reading json input if request is application/json
        $raw = file_get_contents('php://input');
        if (!empty($raw)) {
            $data = json_decode($raw, true);
            $token = $data['csrf_token'] ?? null;
        }
    }

    if (!verifyCsrfToken($token)) {
        jsonError('Security validation failed: Invalid or expired CSRF token.', 403);
    }
}

/**
 * Set standard HTTP security headers
 */
function setSecurityHeaders(): void {
    if (!headers_sent()) {
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: SAMEORIGIN');
        header('X-XSS-Protection: 1; mode=block');
        header('Referrer-Policy: strict-origin-when-cross-origin');
    }
}

/**
 * Record an entry into system_audit_logs table
 */
function logAudit(
    PDO $pdo,
    string $category,
    string $action,
    string $targetId,
    string $targetTitle,
    string $performedBy,
    string $statusBefore = 'None',
    string $statusAfter = 'Active',
    ?string $notes = null
): void {
    try {
        $id = 'aud-sys-' . time() . '-' . rand(100, 999);
        $timestamp = date('Y-m-d H:i') . ' IST';

        $stmt = $pdo->prepare("
            INSERT INTO system_audit_logs 
            (id, timestamp, category, action, target_id, target_title, performed_by, status_before, status_after, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $id,
            $timestamp,
            $category,
            $action,
            $targetId,
            $targetTitle,
            $performedBy,
            $statusBefore,
            $statusAfter,
            $notes
        ]);
    } catch (Throwable $e) {
        error_log("Audit log failed: " . $e->getMessage());
    }
}

/**
 * Get request JSON or POST payload safely
 */
function getJsonInput(): array {
    $raw = file_get_contents('php://input');
    if (!empty($raw)) {
        // Strip UTF-8 BOM if present
        $raw = preg_replace('/^\xEF\xBB\xBF/', '', trim($raw));
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            return array_merge($_POST ?? [], $decoded);
        }
    }
    return $_POST ?? [];
}
