<?php
// Handle CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

// Respond to preflight OPTIONS request and exit
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

header("Content-Type: application/json");

// Get POST data
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["message" => "Invalid data"]);
    exit;
}

// Sanitize inputs
$name    = htmlspecialchars(trim($data['name']));
$email   = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
$mobile  = htmlspecialchars(trim($data['phone'] ?? $data['mobile'] ?? '')); // your frontend uses "phone"
$subject = htmlspecialchars(trim($data['subject']));
$message = htmlspecialchars(trim($data['message']));

// Database credentials
$host = "localhost";
$username = "root";
$password = "";
$database = "ugra_website";

// Connect to DB
$conn = new mysqli($host, $username, $password, $database);
if ($conn->connect_error) {
    echo json_encode(["message" => "Database connection failed."]);
    exit;
}

// Prepare and bind parameters
$stmt = $conn->prepare("INSERT INTO enquiries (name, email, mobile, subject, message) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $name, $email, $mobile, $subject, $message);

if (!$stmt->execute()) {
    echo json_encode(["message" => "Failed to save enquiry to database."]);
    $stmt->close();
    $conn->close();
    exit;
}

$stmt->close();
$conn->close();

// Send Email with PHPMailer
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/SMTP.php';

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = 'smtp.zoho.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'enquiry@ugra.in';
    $mail->Password = 'Trubiz@4321';
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('enquiry@ugra.in', 'Website Enquiry');
    $mail->addAddress('swapna@ugra.in', 'Admin');

    $mail->isHTML(true);
    $mail->Subject = "New Enquiry: $subject";
    $mail->Body    = "
        <strong>Name:</strong> $name<br>
        <strong>Email:</strong> $email<br>
        <strong>Mobile:</strong> $mobile<br>
        <strong>Subject:</strong> $subject<br>
        <strong>Message:</strong><br>$message
    ";

    $mail->send();
    echo json_encode(["message" => "Enquiry submitted successfully!"]);
} catch (Exception $e) {
    echo json_encode(["message" => "Email could not be sent."]);
}
