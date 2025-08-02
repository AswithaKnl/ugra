<?php
// Handle CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["message" => "Invalid request method."]);
    exit;
}

// Sanitize inputs from $_POST
$job_title = htmlspecialchars(trim($_POST['job_title'] ?? ''));
$name      = htmlspecialchars(trim($_POST['name'] ?? ''));
$email     = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone     = htmlspecialchars(trim($_POST['phone'] ?? ''));
$subject   = htmlspecialchars(trim($_POST['subject'] ?? ''));
$message   = htmlspecialchars(trim($_POST['message'] ?? ''));

// Validate required fields
if (empty($name) || empty($email) || empty($job_title)) {
    echo json_encode(["message" => "Required fields missing."]);
    exit;
}

// Handle file upload
$cv_filename = '';
$upload_dir = __DIR__ . '/uploads/';

if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0755, true);
}

$destination = '';
$original_name = '';

if (isset($_FILES['cv']) && $_FILES['cv']['error'] === UPLOAD_ERR_OK) {
    $original_name = basename($_FILES['cv']['name']);
    $extension = pathinfo($original_name, PATHINFO_EXTENSION);
    $allowed_extensions = ['pdf', 'doc', 'docx'];

    if (!in_array(strtolower($extension), $allowed_extensions)) {
        echo json_encode(["message" => "Invalid file type. Only PDF, DOC, DOCX allowed."]);
        exit;
    }

    $cv_filename = uniqid('cv_', true) . '.' . $extension;
    $destination = $upload_dir . $cv_filename;

    if (!move_uploaded_file($_FILES['cv']['tmp_name'], $destination)) {
        echo json_encode(["message" => "Failed to upload CV file."]);
        exit;
    }
} else {
    echo json_encode(["message" => "CV file is required."]);
    exit;
}

// DB connection
$host = "localhost";
$username = "root";
$password = "";
$database = "ugra_website";

$conn = new mysqli($host, $username, $password, $database);
if ($conn->connect_error) {
    echo json_encode(["message" => "Database connection failed: " . $conn->connect_error]);
    exit;
}

// Insert application
$stmt = $conn->prepare("INSERT INTO applications (job_title, name, email, phone, subject, message, cv_filename) VALUES (?, ?, ?, ?, ?, ?, ?)");
if (!$stmt) {
    echo json_encode(["message" => "Database prepare failed: " . $conn->error]);
    $conn->close();
    exit;
}

$stmt->bind_param("sssssss", $job_title, $name, $email, $phone, $subject, $message, $cv_filename);

if (!$stmt->execute()) {
    echo json_encode(["message" => "Failed to insert into database: " . $stmt->error]);
    $stmt->close();
    $conn->close();
    exit;
}

$stmt->close();
$conn->close();

// Send email with PHPMailer
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/SMTP.php';

$mail = new PHPMailer(true);

try {
    $mail->SMTPDebug = 0; // Change to 2 for debugging output
    $mail->Debugoutput = 'html';

    $mail->isSMTP();
    $mail->Host = 'smtp.zoho.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'enquiry@ugra.in';        // Your SMTP email
    $mail->Password = 'Trubiz@4321';            // Use app password if 2FA is enabled
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    $mail->setFrom('enquiry@ugra.in', 'Job Application'); // Must match SMTP user
    $mail->addAddress('swapna@ugra.in', 'Admin');

    // Optional: Reply to applicant
    $mail->addReplyTo($email, $name);

    $mail->isHTML(true);
    $mail->Subject = "New Job Application: $job_title";

    $mail->Body = "
        <strong>Job Title:</strong> $job_title<br>
        <strong>Name:</strong> $name<br>
        <strong>Email:</strong> $email<br>
        <strong>Phone:</strong> $phone<br>
        <strong>Subject:</strong> $subject<br>
        <strong>Message:</strong><br>$message<br>
        <strong>CV Filename:</strong> $cv_filename
    ";

    // Attach the uploaded CV file if it exists
    if ($destination && file_exists($destination)) {
        $mail->addAttachment($destination, $original_name);
    }

    $mail->send();

    echo json_encode(["message" => "Application submitted and email sent successfully!"]);

} catch (Exception $e) {
    echo json_encode(["message" => "Application saved but email failed: " . $mail->ErrorInfo]);
}
