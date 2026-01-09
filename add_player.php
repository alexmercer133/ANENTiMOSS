<?php
header('Content-Type: application/json');

$admin_password = "1234"; // Yönetici şifresi

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['name']) || !isset($data['adminPassword'])) {
    echo json_encode(["error" => "Eksik veri!"]);
    exit;
}

if ($data['adminPassword'] !== $admin_password) {
    echo json_encode(["error" => "Yetkisiz!"]);
    exit;
}

$players = json_decode(file_get_contents('players.json'), true);
$players[] = ["name" => $data['name']];
file_put_contents('players.json', json_encode($players, JSON_PRETTY_PRINT));

echo json_encode(["success" => true]);
?>