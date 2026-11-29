<?php
/**
 * OUR VILLAGE PANCHAYAT - DATABASE CONNECTION (PDO SINGLETON)
 * 
 * Provides safe PDO instances with prepared statement enforcement,
 * UTF-8 mb4 encoding, and strict error handling.
 */

class Database {
    private static ?PDO $instance = null;
    private static ?array $config = null;

    /**
     * Get or load configuration
     */
    public static function getConfig(): array {
        if (self::$config === null) {
            $configFile = __DIR__ . '/../config/config.php';
            if (!file_exists($configFile)) {
                $exampleFile = __DIR__ . '/../config/config.example.php';
                if (file_exists($exampleFile)) {
                    self::$config = require $exampleFile;
                } else {
                    throw new RuntimeException("Configuration file not found. Please create 'config/config.php'.");
                }
            } else {
                self::$config = require $configFile;
            }
        }
        return self::$config;
    }

    /**
     * Get active PDO connection
     *
     * @return PDO
     * @throws PDOException
     */
    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $config = self::getConfig();
            $db = $config['db'];

            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=%s',
                $db['host'] ?? '127.0.0.1',
                $db['port'] ?? 3306,
                $db['dbname'] ?? 'village_panchayat_db',
                $db['charset'] ?? 'utf8mb4'
            );

            try {
                self::$instance = new PDO(
                    $dsn,
                    $db['user'] ?? 'root',
                    $db['password'] ?? '',
                    $db['options'] ?? [
                        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                        PDO::ATTR_EMULATE_PREPARES => false
                    ]
                );
            } catch (PDOException $e) {
                error_log("Database connection error: " . $e->getMessage());
                throw new PDOException("Database connection failed. Please verify MySQL service and credentials in config/config.php.");
            }
        }

        return self::$instance;
    }

    /**
     * Test connection without throwing fatal termination
     */
    public static function isConnected(): bool {
        try {
            self::getConnection();
            return true;
        } catch (Throwable $e) {
            return false;
        }
    }
}
