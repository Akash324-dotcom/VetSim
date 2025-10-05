<?php

require_once 'connection.php';

// Get the fluid name from the GET request
$fluidName = $_GET['fluidName'];

// Prepare the SQL statement to call the stored procedure
$stmt = $conn->prepare("CALL getFluidInfo(?)");

// Bind the fluid name parameter to the SQL statement
$stmt->bind_param("s", $fluidName);

// Execute the SQL statement
$stmt->execute();

// Get the result set from the executed statement
$result = $stmt->get_result();

// Check if there are any rows returned
if ($result && $result->num_rows > 0) {
    // Fetch and output each row's description
    while ($row = $result->fetch_assoc()) {
        echo $row['Description'];
    }
} else {
    // Output a message if no information is found
    echo "No drug information found for " . $fluidName;
}

$stmt->close();
$conn->close();
