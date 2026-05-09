<?php
require 'koneksi.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);

$username = $data['fullname'];
$email = $data['email'];
$password = $data['password'];

$cek_email = $conn->query("SELECT * FROM users WHERE email = '$email'");
if ($cek_email->num_rows > 0) {
    echo json_encode(["status" => "error", "message" => "Email sudah terdaftar!"]);
    exit;
}

$hashed_password = password_hash($password, PASSWORD_DEFAULT);

$sql = "INSERT INTO users (username, email, password) VALUES ('$username', '$email', '$hashed_password')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "success", "message" => "Registrasi berhasil!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Gagal menyimpan data: " . $conn->error]);
}

$conn->close();
?>