<?php

require_once "serverlogin.php";

/**
 * This script handles the addition of a new patient to the database.
 * It validates the input fields, inserts the patient information into the database,
 * and handles the CSV upload if provided.
 *
 * Functions:
 * - validateInput($field, $field_name, &$error_messages): Validates the input field and adds an error message if the field is empty.
 *
 * Variables:
 * - $error_messages: An array to store error messages.
 * - $name: The name of the patient.
 * - $procedure: The procedure to be performed on the patient.
 * - $breed: The breed of the patient.
 * - $color: The color of the patient.
 * - $species: The species of the patient.
 * - $user_image: The image of the patient uploaded by the user.
 * - $csv_upload: The CSV data uploaded by the user.
 * - $age: The age of the patient.
 * - $gender: The gender of the patient.
 * - $weight: The weight of the patient.
 * - $primary_key: The primary key of the inserted patient record.
 * - $conn: The database connection object.
 *
 * Error Handling:
 * - If any required field is missing, an alert is displayed with the error messages and the user is redirected to the index page.
 * - If there is an exception, the exception message is displayed.
 *
 * Database Operations:
 * - Inserts the patient information into the `patientinfo` table.
 * - If the insertion is successful, the primary key of the inserted record is retrieved and the CSV uploader script is included.
 */

function validateInput($field, $field_name, &$error_messages)
{
    if (isset($_POST[$field]) && !empty($_POST[$field])) {
        return $_POST[$field];
    } else {
        array_push($error_messages, "$field_name is required");
        return null;
    }
}

try {
    $error_messages = array();

    $name = validateInput("name", "Name", $error_messages);
    $procedure = validateInput("procedure", "Procedure", $error_messages);
    $breed = validateInput("breed", "Breed", $error_messages);
    $color = validateInput("color", "Color", $error_messages);
    $species = validateInput("species", "Species", $error_messages);
    $user_image = validateInput("user-image", "User image", $error_messages);
    $csv_upload = validateInput("csv-upload", "CSV casedata", $error_messages);
    $age = validateInput("age", "Age", $error_messages);
    $gender = validateInput("gender", "Gender", $error_messages);
    $weight = validateInput("weight", "Weight", $error_messages);

    if ($csv_upload) {
        $csv_upload = json_decode($csv_upload, true);
    }

    if (empty($error_messages)) {
        $sql = "INSERT INTO patientinfo (`PatientName`, Breed, Species, Age, Gender, Color, `Weight`, `Procedure`, Picture) VALUES ('$name','$breed', '$species', $age, '$gender', '$color', $weight, '$procedure', '$user_image')";
        if ($conn->query($sql) === true) {
            global $primary_key;
            global $conn;
            global $csv_upload;

            $primary_key = $conn->insert_id;

            include './csvUploader.php';
        } else {
            echo $conn->error;
        }
        unset($_POST);
    } else {
        echo '<script type="text/javascript">';
        echo 'alert("' . implode("\\n", $error_messages) . '");';
        echo 'window.location.href = "index.php";';
        echo '</script>';
    }
} catch (Exception $e) {
    echo $e->getMessage();
}
