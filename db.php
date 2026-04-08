<?php
$conn = new mysqli("localhost", "root", "", "canteen_db");

if ($conn->connect_error) {
    die("Connection failed");
}
?>