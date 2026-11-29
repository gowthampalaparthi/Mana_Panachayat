<?php
/**
 * OUR VILLAGE PANCHAYAT - LOCAL ACTIVE CONFIGURATION
 * 
 * Configured for XAMPP default local environment (MySQL host 127.0.0.1, user 'root', no password).
 */

return [
    'db' => [
        'host' => '127.0.0.1',
        'port' => 3306,
        'dbname' => 'village_panchayat_db',
        'user' => 'root',
        'password' => '',
        'charset' => 'utf8mb4',
        'options' => [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
        ]
    ],
    'app' => [
        'name' => 'OUR VILLAGE PANCHAYAT | మా గ్రామ పంచాయతీ',
        'env' => 'development',
        'debug' => true,
        'url' => 'http://localhost/MY%20PROJECTS',
        'session_lifetime' => 86400,
        'default_village' => 'Parchuru (Headquarters)',
        'default_mandal' => 'Parchuru',
        'default_district' => 'Bapatla',
        'state' => 'Andhra Pradesh'
    ]
];
