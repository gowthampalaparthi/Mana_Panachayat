<?php
/**
 * OUR VILLAGE PANCHAYAT - DATABASE INSTALLATION & SCHEMA IMPORT SCRIPT
 * 
 * Can be run from CLI:
 *   c:\xampp\php\php.exe setup_db.php
 * Or via web browser:
 *   http://localhost/MY%20PROJECTS/setup_db.php
 */

$isCli = (php_sapi_name() === 'cli');

if (!$isCli) {
    header('Content-Type: text/html; charset=utf-8');
}

echo $isCli ? "===============================================================\n" : "<pre style='font-family:monospace; background:#0f172a; color:#f8fafc; padding:20px; border-radius:8px;'>";
echo $isCli ? "  OUR VILLAGE PANCHAYAT - DATABASE SETUP & IMPORT UTILITY\n" : "<h3>OUR VILLAGE PANCHAYAT - DATABASE SETUP & IMPORT UTILITY</h3>\n";
echo $isCli ? "===============================================================\n" : "<hr style='border-color:#334155;'>";

$configFile = __DIR__ . '/config/config.php';
if (!file_exists($configFile)) {
    $configFile = __DIR__ . '/config/config.example.php';
}

if (!file_exists($configFile)) {
    $err = "FATAL: Config file not found at config/config.php\n";
    echo $err;
    exit(1);
}

$config = require $configFile;
$dbConfig = $config['db'];

$host = $dbConfig['host'] ?? '127.0.0.1';
$port = (int) ($dbConfig['port'] ?? 3306);
$user = $dbConfig['user'] ?? 'root';
$pass = $dbConfig['password'] ?? '';
$dbname = $dbConfig['dbname'] ?? 'village_panchayat_db';
$charset = $dbConfig['charset'] ?? 'utf8mb4';

echo "1. Connecting to MySQL server at {$host}:{$port} as '{$user}'... ";

try {
    // Connect without dbname first to allow database creation
    $dsn = "mysql:host={$host};port={$port};charset={$charset}";
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);
    echo "[OK]\n";
} catch (PDOException $e) {
    echo "[FAILED]\n";
    echo "ERROR: " . $e->getMessage() . "\n";
    echo "\nPlease ensure MySQL is running in XAMPP and credentials in config/config.php are correct.\n";
    exit(1);
}

echo "2. Ensuring database '{$dbname}' exists... ";
try {
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$dbname}` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `{$dbname}`");
    echo "[OK]\n";
} catch (PDOException $e) {
    echo "[FAILED]\n";
    echo "ERROR: " . $e->getMessage() . "\n";
    exit(1);
}

$schemaFile = __DIR__ . '/database/schema.sql';
if (!file_exists($schemaFile)) {
    echo "FATAL: Schema file not found at database/schema.sql\n";
    exit(1);
}

echo "3. Reading and executing schema & starter data from 'database/schema.sql'... ";
$sql = file_get_contents($schemaFile);

try {
    // Execute SQL script
    $pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, 0);
    $pdo->exec($sql);
    echo "[OK]\n";
} catch (PDOException $e) {
    // If multi-query is not allowed in a single exec, parse statements
    echo "[Multi-exec fallback, executing statement by statement]... ";
    try {
        $statements = array_filter(array_map('trim', explode(";\n", $sql)));
        foreach ($statements as $stmtSql) {
            if (!empty($stmtSql) && substr($stmtSql, 0, 2) !== '--') {
                $pdo->exec($stmtSql);
            }
        }
        echo "[OK]\n";
    } catch (PDOException $ex) {
        echo "[FAILED]\n";
        echo "ERROR: " . $ex->getMessage() . "\n";
        exit(1);
    }
}

echo "4. Verifying imported tables and starter rows:\n";
$tables = [
    'accounts' => 'User & Staff Accounts',
    'official_profiles' => 'Leadership & Ward Member Profiles',
    'members' => 'Public Members Directory',
    'complaints' => 'Grievances / Complaints',
    'complaint_timeline' => 'Grievance Audit Timeline',
    'funds_transactions' => 'Funds Ledger Transactions',
    'projects' => 'Development Works',
    'taxes' => 'House & Water Taxes',
    'events' => 'Village Events',
    'departments' => 'Mandated Departments',
    'documents' => 'Public Documents',
    'schemes' => 'Welfare Schemes',
    'gallery' => 'Gallery Items',
    'announcements' => 'Announcements',
    'meetings' => 'Grama Sabha Meetings',
    'notifications' => 'In-app Notifications',
    'system_audit_logs' => 'System Audit Logs',
    'employment_schemes' => 'Employment Schemes',
    'local_opportunities' => 'Local Job Opportunities'
];

foreach ($tables as $table => $desc) {
    try {
        $stmt = $pdo->query("SELECT COUNT(*) AS cnt FROM `{$table}`");
        $cnt = $stmt->fetch()['cnt'] ?? 0;
        printf("   - %-22s: %3d records (%s)\n", $table, $cnt, $desc);
    } catch (Throwable $e) {
        printf("   - %-22s: [MISSING: %s]\n", $table, $e->getMessage());
    }
}

echo "\n===============================================================\n";
echo "  DATABASE SETUP COMPLETE!\n";
echo "  Database Name: {$dbname}\n";
echo "  Host:          {$host}:{$port}\n";
echo "  Ready to serve Andhra Pradesh Village Portal with MySQL & PHP!\n";
echo "===============================================================\n";

if (!$isCli) {
    echo "\n<a href='index.php' style='display:inline-block; margin-top:15px; padding:10px 20px; background:#1b5e20; color:white; text-decoration:none; border-radius:6px; font-weight:bold;'>🚀 Open Village Portal (index.php) →</a>";
    echo "</pre>";
}
