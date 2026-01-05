<?php
require_once 'connection.php';

// Handle JSON input
$input = json_decode(file_get_contents('php://input'), true);

// Handle form-data with file upload
if (empty($input)) {
    $input = $_POST;
}

if (empty($input['npm']) || empty($input['nama']) || empty($input['kelas'])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'NPM, Nama, and Kelas are required'
    ]);
    exit();
}

$foto = null;

// Handle file upload
if (isset($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
    $upload_dir = '../my-frontend/public/uploads/';
    
    // Create directory if not exists
    if (!is_dir($upload_dir)) {
        mkdir($upload_dir, 0777, true);
    }
    
    $file_extension = pathinfo($_FILES['foto']['name'], PATHINFO_EXTENSION);
    $allowed_extensions = ['jpg', 'jpeg', 'png', 'gif'];
    
    if (!in_array(strtolower($file_extension), $allowed_extensions)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Only JPG, JPEG, PNG, and GIF files are allowed'
        ]);
        exit();
    }
    
    $foto = time() . '_' . basename($_FILES['foto']['name']);
    $target_file = $upload_dir . $foto;
    
    if (!move_uploaded_file($_FILES['foto']['tmp_name'], $target_file)) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Failed to upload file'
        ]);
        exit();
    }
}

try {
    $stmt = $pdo->prepare("INSERT INTO mhs_nurulloh (npm, nama, kelas, foto) VALUES (?, ?, ?, ?)");
    $stmt->execute([
        $input['npm'],
        $input['nama'],
        $input['kelas'],
        $foto
    ]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Data created successfully',
        'id' => $pdo->lastInsertId()
    ]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>