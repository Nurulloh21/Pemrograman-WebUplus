<?php
require_once 'connection.php';

try {
    $stmt = $pdo->query("SELECT * FROM mhs_nurulloh ORDER BY id DESC");
    $data = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'data' => $data
    ]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>