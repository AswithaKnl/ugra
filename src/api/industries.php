<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$password = "";
$database = "ugra_website";

$conn = mysqli_connect($host, $user, '', $database);
$response = [];

if ($conn) {
    // Get industry from URL param
    $industry = isset($_GET['industry']) ? $_GET['industry'] : '';

    if ($industry !== '') {
        $stmt = $conn->prepare("SELECT * FROM industry_expertise WHERE industry_name = ?");
        $stmt->bind_param("s", $industry);
        $stmt->execute();
        $result = $stmt->get_result();
    } else {
        $result = mysqli_query($conn, "SELECT * FROM industry_expertise");
    }

    if ($result) {
        while ($row = mysqli_fetch_assoc($result)) {
            $response[] = $row;
        }
        echo json_encode($response, JSON_PRETTY_PRINT);
    } else {
        echo json_encode(["error" => "No result found"]);
    }
} else {
    echo json_encode(["error" => "Database connection failed"]);
}
?>
