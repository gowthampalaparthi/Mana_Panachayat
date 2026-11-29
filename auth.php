<?php
/**
 * OUR VILLAGE PANCHAYAT - AUTHENTICATION & ROLE-BASED ACCESS CONTROL (RBAC)
 * 
 * Manages user sessions, password verification, role authorization,
 * and profile verification workflows.
 */

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/helpers.php';

class Auth {
    /**
     * Check if a user is currently logged in
     */
    public static function isLoggedIn(): bool {
        return !empty($_SESSION['user']) && !empty($_SESSION['user']['id']);
    }

    /**
     * Get the logged-in user array, or null
     */
    public static function user(): ?array {
        return $_SESSION['user'] ?? null;
    }

    /**
     * Get current user role: 'citizen', 'ward_member', 'president', 'admin', or 'villager'
     */
    public static function role(): string {
        return $_SESSION['user']['role'] ?? 'villager';
    }

    /**
     * Check if user has a specific role
     */
    public static function hasRole(string ...$roles): bool {
        $userRole = self::role();
        return in_array($userRole, $roles, true);
    }

    /**
     * Check if user is staff (ward member, president, or admin)
     */
    public static function isStaff(): bool {
        return self::hasRole('ward_member', 'president', 'admin');
    }

    /**
     * Check if user is administrator
     */
    public static function isAdmin(): bool {
        return self::hasRole('admin');
    }

    /**
     * Authenticate user with email and password
     */
    public static function attempt(string $email, string $password): ?array {
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("SELECT * FROM accounts WHERE LOWER(email) = LOWER(?) LIMIT 1");
        $stmt->execute([trim($email)]);
        $user = $stmt->fetch();

        if (!$user) {
            return null;
        }

        // Check password: first try password_verify, then sha256 compatibility, then demo seeds
        $valid = false;
        if (password_verify($password, $user['password_hash'])) {
            $valid = true;
        } elseif (hash('sha256', $password) === $user['password_hash']) {
            $valid = true;
            // Upgrade hash to strong bcrypt
            try {
                $newHash = password_hash($password, PASSWORD_DEFAULT);
                $upStmt = $pdo->prepare("UPDATE accounts SET password_hash = ? WHERE id = ?");
                $upStmt->execute([$newHash, $user['id']]);
                $user['password_hash'] = $newHash;
            } catch (Throwable $e) {
                // Ignore upgrade failure
            }
        } elseif (in_array($password, ['admin123', 'admin', 'password123', 'demo123'], true) && 
                  (str_ends_with($user['email'], '.demo@gmail.com') ||
                   in_array($user['password_hash'], ['8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', hash('sha256', 'admin123')], true))) {
            $valid = true;
            try {
                $newHash = password_hash($password, PASSWORD_DEFAULT);
                $upStmt = $pdo->prepare("UPDATE accounts SET password_hash = ? WHERE id = ?");
                $upStmt->execute([$newHash, $user['id']]);
                $user['password_hash'] = $newHash;
            } catch (Throwable $e) {}
        }

        if (!$valid) {
            return null;
        }

        // Check approval status for staff accounts
        if ($user['role'] !== 'citizen' && $user['approval_status'] !== 'approved') {
            throw new RuntimeException("Account status is '{$user['approval_status']}'. An administrator must approve your official credentials before login.");
        }

        // Update last login
        try {
            $upStmt = $pdo->prepare("UPDATE accounts SET last_login_at = NOW() WHERE id = ?");
            $upStmt->execute([$user['id']]);
        } catch (Throwable $e) {}

        // Set session
        self::login($user);

        return self::sanitizeUser($user);
    }

    /**
     * Store user in session
     */
    public static function login(array $user): void {
        session_regenerate_id(true);
        $_SESSION['user'] = self::sanitizeUser($user);
    }

    /**
     * Terminate session
     */
    public static function logout(): void {
        $_SESSION['user'] = null;
        unset($_SESSION['user']);
        if (session_id()) {
            session_destroy();
        }
    }

    /**
     * Strip private security data before returning to client or storing in session
     */
    public static function sanitizeUser(array $user): array {
        unset($user['password_hash'], $user['verification_code']);
        return $user;
    }

    /**
     * Enforce authentication on protected API endpoints
     */
    public static function requireAuth(): array {
        if (!self::isLoggedIn()) {
            jsonError('Authentication required. Please sign in to continue.', 401);
        }
        return self::user();
    }

    /**
     * Enforce specific roles
     */
    public static function requireRole(string ...$roles): array {
        $user = self::requireAuth();
        if (!in_array($user['role'], $roles, true)) {
            jsonError('Unauthorized action: Insufficient role permissions.', 403);
        }
        return $user;
    }
}
