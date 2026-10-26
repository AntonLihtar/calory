<?php

try {
    $pdo = new PDO(
        'pgsql:host=db;port=5432;dbname=calory',
        'calory_user',
        getenv('DB_PASSWORD'),
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $result = $pdo->query('SELECT version()')->fetchColumn();

    echo "Connected to PostgreSQL!\n";
    echo "Version: " . $result . "\n";
} catch (PDOException $e) {
    echo "Database connection failed: " . $e->getMessage() . "\n";
    exit(1);
}
