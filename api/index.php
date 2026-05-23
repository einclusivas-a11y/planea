<?php
// Colocar en api/index.php
if (strpos($_SERVER['REQUEST_URI'], 'debug.php') !== false) {
    include 'debug.php';
    exit;
}
?>