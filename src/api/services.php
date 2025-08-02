<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$password = "";
$database = "ugra_website";

$conn = mysqli_connect($host, $user, $password, $database);
$response = [];

if ($conn) {
    $sql = "SELECT * FROM services";
    $result = mysqli_query($conn, $sql);
    if ($result) {
        while ($row = mysqli_fetch_assoc($result)) {
            $response[] = $row;
        }
        echo json_encode($response, JSON_PRETTY_PRINT);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Failed to fetch data"]);
    }
} else {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
}
?>
