<?php

    /**
    * This script retrieves fluid information based on the selected dropdown value.
    *
    * It performs the following steps:
    * 1. Includes the server login script to establish a database connection.
    * 2. Retrieves and sanitizes the 'FluidID' from the POST request.
    * 3. Prepares and executes a SQL query to fetch fluid information from the 'fluidinfo' table.
    * 4. Binds the 'FluidID' parameter to the prepared statement to prevent SQL injection.
    * 5. Executes the query and fetches the result.
    * 6. If a matching fluid is found, it displays the fluid description.
    * 7. If no matching fluid is found, it displays a message indicating no fluid was selected.
    * 8. Closes the prepared statement and the database connection.
    *
    * @package FluidInfoData
    * @requires serverlogin.php
    * @param int $FluidIDSelected The ID of the selected fluid, retrieved from the POST request.
    * @return void
    */

    // Gets fluid information based on chosen dropdown
    require_once 'serverlogin.php';

    // Assuming the input comes from a POST request, it's essential to sanitize it.
    $FluidIDSelected = isset($_POST['FluidID']) ? $_POST['FluidID'] : '';
    $FluidIDSelected = intval($FluidIDSelected); // Sanitize as an integer to prevent SQL injection

    $query = "SELECT * FROM fluidinfo WHERE FluidID = ?";
    $stmt = $conn->prepare($query);

    // Bind the parameter to the prepared statement
    $stmt->bind_param("i", $FluidIDSelected);

    $stmt->execute();
    $result = $stmt->get_result();

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    $fluid_id = $row['FluidID'];
    $fluid_name = $row['FluidName'];
    $fluid_des = $row['Description'];
    echo "<p>$fluid_des</p>";
} else {
    echo "<p>No Fluid selected<p>";
}

    $stmt->close();
    $conn->close();
