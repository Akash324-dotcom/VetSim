<?php

  /**
   * Handles the CSV upload and inserts the data into the caseData table.
   *
   * This script processes a POST request containing CSV data, encodes the data
   * into JSON format, and inserts it into the caseData table in the database.
   *
   * Expected POST data:
   * - $csv_upload: An associative array containing the CSV data with the following keys:
   *   - heartRate
   *   - spo2HeartRate
   *   - temperature
   *   - bloodPressure
   *   - spo2
   *   - respiratoryRate
   *   - time
   * - $primary_key: The primary key (PatientID) for the caseData table.
   *
   * Database table structure:
   * - caseData:
   *   - PatientID
   *   - heartRate
   *   - SpO2HeartRate
   *   - tempurature
   *   - bloodPressure
   *   - SpO2
   *   - respiratoryRate
   *   - timeStamp
   *
   * Redirects to index.php on successful insertion, otherwise outputs the database error.
   *
   * @param array $csv_upload The CSV data to be uploaded.
   * @param string $primary_key The primary key for the caseData table.
   * @param object $conn The database connection object.
   */

if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($csv_upload) && !empty($csv_upload)) {
    $columns = ['heartRate', 'spo2HeartRate', 'temperature', 'bloodPressure', 'spo2', 'respiratoryRate', 'time'];
    $values = [];

    foreach ($columns as $column) {
        $values[$column] = json_encode($csv_upload[$column]);
    }

    $sql = "INSERT INTO caseData (PatientID, heartRate, SpO2HeartRate, tempurature, bloodPressure, SpO2, respiratoryRate, timeStamp) VALUES ('$primary_key', '{$values['heartRate']}', '{$values['spo2HeartRate']}', '{$values['temperature']}', '{$values['bloodPressure']}', '{$values['spo2']}', '{$values['respiratoryRate']}', '{$values['time']}')";

    if ($conn->query($sql) === true) {
        header("Location:index.php");
    } else {
        echo $conn->error;
    }
}
