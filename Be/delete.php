<?php
require_once 'connection.php';

$input = json_decode(file_get_contents('php://input'), true);

if (!isset($_GET['id']) && !isset($input['id'])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'ID is required'
    ]);
    exit();
}

$id = $_GET['id'] ?? $input['id'];

try {
    // Get foto before delete
    $stmt = $pdo->prepare("SELECT foto FROM mhs_nurulloh WHERE id = ?");
    $stmt->execute([$id]);
    $data = $stmt->fetch();
    
    if (!$data) {
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'Data not found'
        ]);
        exit();
    }
    
    // Delete file if exists
    if ($data['foto']) {
        $upload_dir = '../my-frontend/public/uploads/';
        $file_path = $upload_dir . $data['foto'];
        if (file_exists($file_path)) {
            unlink($file_path);
        }
    }
    
    // Delete from database
    $stmt = $pdo->prepare("DELETE FROM mhs_nurulloh WHERE id = ?");
    $stmt->execute([$id]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Data deleted successfully'
    ]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>