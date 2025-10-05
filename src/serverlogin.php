<?php

ob_start();
require_once('dot-env.php');

//Server Login Information

$db_hostname = $_ENV['DB_HOSTNAME'] ?? 'outreach-projects.cs.dal.ca'; // Database Hostname
$db_username = $_ENV['DB_USERNAME'] ?? 'petmed';      // Database Username
$db_password = $_ENV['DB_PASSWORD'] ?? 'DOG:cat:Horse:44';      // Database Password
$db_database = $_ENV['DB_DATABASE'] ?? 'petmed';  // Database Name

//  Database connection using object-oriented
$conn = new mysqli($db_hostname, $db_username, $db_password, $db_database);

//  Object-oriented prepared statement that determines if the database is connected or not
if ($conn->connect_error) {
    die("Connection failed!" . mysqli_connect_error());
}

// Endpoint to retrieve data from the database
$query = "SELECT * FROM patientinfo";
$result = $conn->query($query);

$query1 = "SELECT * FROM casedata LIMIT 10";
$result1 = $conn->query($query1);

$queryStartDataCase4 = "SELECT * FROM casedata Where PatientID LIKE 4";
$resultCase4 = $conn->query($queryStartDataCase4);

// Process the result and convert it to JSON
$data = array();
$casedata = array();
$case4data = array();

// Function to fetch data from the database
function fetchData($result)
{
    $data = array();
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
    }
    return $data;
}

$data = fetchData($result);
$casedata = fetchData($result1);
$case4data = fetchData($resultCase4);

$jsonData = json_encode($data);
$caseJsonData = json_encode($casedata);
$case4JsonData = json_encode($case4data);

mysqli_select_db($conn, $db_database) or die("Unable to select database:" . mysqli_error($conn));
?>

<!-- Linking to main.js -->
<!DOCTYPE html>
<html lang="en" xml:lang="en">

<head>
    <title>VetSim</title>
</head>

<body>
    <!-- No content needed -->
</body>
<script type="text/javascript">
    //global variable
    window.caseData = <?= $jsonData ?>;
    window.startCaseData = <?= $caseJsonData ?>;
    window.startCaseData4 = <?= $case4JsonData ?>;

    // Function to parse the data
    function parseData(dataArray) {
        return dataArray.map(data => {
            for (const key in data) {
                data[key] = JSON.parse(data[key]);
            }
            return data;
        });
    }

    // Parse the data
    window.startCaseData = parseData(window.startCaseData);
    window.startCaseData4 = parseData(window.startCaseData4);
</script>

</html>