<?php

/**
 * Handles the file upload process.
 *
 * This script processes the uploaded file from the form, moves it to the target directory,
 * and returns the path to the uploaded file.
 *
 * @var string $tempFile The temporary file path of the uploaded file.
 * @var string $path The target directory path where the file will be moved.
 * @var string $targetFile The full path to the target file including the file name.
 *
 * @return string The relative path to the uploaded file.
*/

// Get the temporary file path and original file name
$tempFile = $_FILES['file']['tmp_name'];
$fileName = basename($_FILES['file']['name']);

// Sanitize the file name
$fileName = preg_replace("/[^a-zA-Z0-9\.\-_]/", "", $fileName);

// Generate a unique file name to prevent overwriting
$uniqueFileName = uniqid() . '_' . $fileName;

// Define the target directory
$uploadDir = __DIR__ . '/assets/img/';

// Ensure the upload directory exists
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Set the target file path
$targetFile = $uploadDir . $uniqueFileName;

// Move the uploaded file to the target directory
if (move_uploaded_file($tempFile, $targetFile)) {
    echo "Picture uploaded successfully.";
} else {
    echo 'Error uploading file.';
}
