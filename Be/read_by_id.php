<?php
require_once 'connection.php';

if (!isset($_GET['id'])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'ID is required'
    ]);
    exit();
}

try {
    $stmt = $pdo->prepare("SELECT * FROM mhs_nurulloh WHERE id = ?");
    $stmt->execute([$_GET['id']]);
    $data = $stmt->fetch();
    
    if ($data) {
        echo json_encode([
            'success' => true,
            'data' => $data
        ]);
    } else {
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'Data not found'
        ]);
    }
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>