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
    $sql = "SELECT * FROM job_postings WHERE status = 'Active'";
    $result = mysqli_query($conn, $sql);
    
    if ($result) {
        $i = 0;
        while ($row = mysqli_fetch_assoc($result)) {
            $response[$i]['id'] = $row['id'];
            $response[$i]['title'] = $row['title'];
            $response[$i]['department'] = $row['department'];
            $response[$i]['description'] = $row['description'];
            $response[$i]['responsibilities'] = $row['responsibilities'];
            $response[$i]['qualifications'] = $row['Qualifications']; // Capital Q
            $response[$i]['experience_required'] = $row['experience_required'];
            $i++;
        }

        echo json_encode($response, JSON_PRETTY_PRINT);
    }
} else {
    echo json_encode(['error' => 'Database connection failed']);
}
?>
