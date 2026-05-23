<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: text/plain; charset=utf-8');

// Simular una petición POST al endpoint de registro
$data = [
    'name' => 'Test User ' . time(),
    'email' => 'testuser' . time() . '@example.com',
    'password' => 'Password123'
];

$ch = curl_init('https://curriculum.free.nf/api/auth.php?action=register');
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, false);

echo "=== Enviando POST a auth.php?action=register ===\n";
echo "Nombre: " . $data['name'] . "\n";
echo "Email: " . $data['email'] . "\n";
echo "Contraseña: " . $data['password'] . "\n\n";

$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curl_error = curl_error($ch);

curl_close($ch);

echo "=== Respuesta ===\n";
echo "HTTP Code: " . $http_code . "\n";
echo "cURL Error: " . ($curl_error ? $curl_error : "Ninguno") . "\n\n";
echo "Response Body:\n";
echo $response . "\n";

// Intentar parsear JSON si es posible
if ($response) {
    $json = json_decode($response, true);
    if ($json) {
        echo "\n=== JSON Parseado ===\n";
        echo json_encode($json, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) . "\n";
    }
}

echo "\nDONE\n";
