<?php

/**
 * This script retrieves drug information from the database based on the drug name provided via a GET request.
 *
 * It requires a database connection file 'serverlogin.php' to be included.
 *
 * @file getDrugInfo.php
 *
 * @param string $_GET['drugName'] The name of the drug to retrieve information for.
 *
 * The script performs the following steps:
 * 1. Retrieves the drug name from the GET request.
 * 2. Prepares a SQL statement to call the stored procedure 'getDrugInfo' with the drug name as a parameter.
 * 3. Executes the statement and fetches the result.
 * 4. If the result contains rows, it echoes the 'Description' field of each row.
 * 5. If no rows are found, it echoes a message indicating no drug was selected along with the provided drug name.
 * 6. Closes the statement and the database connection.
 *
 * @return void
 */

require_once 'serverlogin.php';

$drugName = $_GET['drugName'];

// Create connection to database to retrieve drug information
$stmt = $conn->prepare("CALL getDrugInfo(?)");
$stmt->bind_param("s", $drugName);
$stmt->execute();
$result = $stmt->get_result();

// Output drug information
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        echo $row['Description'];
    }
} else {
    echo "<p>No Drug selected<p>" . $drugName;
}

$stmt->close();
$conn->close();
