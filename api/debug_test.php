<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "START\n";

header('Content-Type: text/plain; charset=utf-8');

echo "Headers sent\n";

$host = 'sql308.infinityfree.com';
$user = 'if0_41988836';
$pass = 'sincesar2012';
$dbname = 'if0_41988836_planea';

echo "Credentials set\n";

$mysqli = @mysqli_connect($host, $user, $pass, $dbname);

echo "Connect attempt done\n";

if (!$mysqli) {
  echo "DB Connection FAILED\n";
  echo "Error: " . mysqli_connect_error() . "\n";
  exit;
}

echo "DB Connection OK\n";

$res = @mysqli_query($mysqli, 'SELECT 1 AS ok');

if ($res) {
  echo "Query test: OK\n";
} else {
  echo "Query test FAILED\n";
  echo "Error: " . mysqli_error($mysqli) . "\n";
}

mysqli_close($mysqli);
echo "DONE\n";
