<?php
// Simple Contact Form Handler (Working Version)

header('Content-Type: application/json');

// ---- CONFIG ----
$file = __DIR__ . "/messages.txt"; // ensures correct path

// ---- CHECK METHOD ----
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["success" => false, "message" => "Invalid request"]);
    exit;
}

// ---- GET DATA ----
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$message = trim($_POST["message"] ?? "");

// ---- VALIDATION ----
if ($name == "" || $email == "" || $message == "") {
    echo json_encode(["success" => false, "message" => "All fields are required"]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["success" => false, "message" => "Invalid email"]);
    exit;
}

// ---- FORMAT DATA ----
$data = "----------------------\n";
$data .= "Date: " . date("Y-m-d H:i:s") . "\n";
$data .= "Name: $name\n";
$data .= "Email: $email\n";
$data .= "Message: $message\n\n";

// ---- SAVE TO FILE ----
$result = file_put_contents($file, $data, FILE_APPEND);

if ($result === false) {
    echo json_encode([
        "success" => false,
        "message" => "Error saving message"
    ]);
    exit;
}

// ---- SUCCESS ----
echo json_encode([
    "success" => true,
    "message" => "Message saved successfully!"
]);

?>
