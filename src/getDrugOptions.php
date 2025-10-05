<?php

/**
 * This script retrieves dosage options for a selected drug from the database and outputs them as HTML <option> elements.
 *
 *
 * The script performs the following steps:
 * 1. Includes the server login credentials.
 * 2. Retrieves the selected DrugID from the POST request.
 * 3. Executes a SQL query to fetch the dosage values for the selected drug.
 * 4. If dosage values are found:
 *    - Initializes an array to store the dosage values.
 *    - Iterates through the query result and populates the array with dosage values.
 *    - Converts the array to JSON and logs it to the console (for debugging purposes).
 *    - Outputs each dosage value as an HTML <option> element.
 * 5. If no dosage values are found, outputs a message indicating no drug options are available.
 * 6. Closes the database connection.
 *
 * @package Vetsim
 * @subpackage DrugOptions
 */

require_once 'serverlogin.php';
$DrugIDSelected = $_POST['DrugID'];

$query = "SELECT Dose FROM drugdoses WHERE DrugDoseName = (SELECT drugname FROM druginfo WHERE DrugID = $DrugIDSelected)";

$result = $conn->query($query);

if (mysqli_num_rows($result) > 0) {
    // Initializes an array to store the Dosage values
    $dosesArray = array();

    while ($row = $result->fetch_assoc()) {
        // Add the 'dose' value to the $dosesArray
        $dosesArray[] = $row["Dose"];
    }

    // Convert the $dosesArray to JSON (You can remove this line, as it's not necessary for the current code)
    $jsDosesArray = json_encode($dosesArray);
    // Convert the $dosesArray to JSON (You can remove this line, as it's not necessary for the current code)
    $jsDosesArray = json_encode($dosesArray);

    $length = count($dosesArray);
    $length = count($dosesArray);

    echo <<<DATA
                <script>
                console.log($jsDosesArray);
                </script>
        DATA;


    for ($i = 0; $i < $length; $i++) {
        echo '<option value="' . $i . '">' . $dosesArray[$i] . '</option>';
    }
} else {
    echo "NO Drug options";
}

$conn->close();
