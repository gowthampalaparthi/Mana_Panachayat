<?php
/**
 * OUR VILLAGE PANCHAYAT - DATABASE & APPLICATION CONFIGURATION TEMPLATE
 * 
 * Copy this file to 'config.php' and customize with your local database credentials.
 * Keep config.php out of version control and public repositories.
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
        'env' => 'development', // 'development' or 'production'
        'debug' => true,
        'url' => 'http://localhost/MY%20PROJECTS',
        'session_lifetime' => 86400, // 24 hours
        'default_village' => 'Parchuru (Headquarters)',
        'default_mandal' => 'Parchuru',
        'default_district' => 'Bapatla',
        'state' => 'Andhra Pradesh'
    ]
];
