<?php
require_once 'connection.php';

// Handle JSON input
$input = json_decode(file_get_contents('php://input'), true);

// Handle form-data with file upload
if (empty($input)) {
    $input = $_POST;
}

if (empty($input['id']) || empty($input['npm']) || empty($input['nama']) || empty($input['kelas'])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'ID, NPM, Nama, and Kelas are required'
    ]);
    exit();
}

// Get existing data
$stmt = $pdo->prepare("SELECT foto FROM mhs_nurulloh WHERE id = ?");
$stmt->execute([$input['id']]);
$existing = $stmt->fetch();

if (!$existing) {
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'message' => 'Data not found'
    ]);
    exit();
}

$foto = $existing['foto'];

// upload directory (used for deletion and uploads)
$upload_dir = __DIR__ . '/../my-frontend/public/uploads/';

// If client asked to remove existing photo, delete file and clear $foto
if (!empty($input['remove_photo']) && $input['remove_photo'] == '1') {
    if ($foto && file_exists($upload_dir . $foto)) {
        @unlink($upload_dir . $foto);
    }
    $foto = '';
}

// Handle file upload
if (isset($_FILES['foto']) && $_FILES['foto']['error'] === UPLOAD_ERR_OK) {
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
    
    // If there was an existing file (not already removed), delete it before saving new
    if ($foto && file_exists($upload_dir . $foto)) {
        @unlink($upload_dir . $foto);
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
    $stmt = $pdo->prepare("UPDATE mhs_nurulloh SET npm = ?, nama = ?, kelas = ?, foto = ? WHERE id = ?");
    $stmt->execute([
        $input['npm'],
        $input['nama'],
        $input['kelas'],
        $foto,
        $input['id']
    ]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Data updated successfully'
    ]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage()
    ]);
}
?>