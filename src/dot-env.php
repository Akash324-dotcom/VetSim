<?php

/*
 * Loads environment variables from a .env file into the $_ENV superglobal.
 *
 * @param string $filePath The path to the .env file.
 *
 * The function reads the .env file line by line, and for each line that matches
 * the pattern of an environment variable assignment (e.g., VAR_NAME=value), it
 * extracts the variable name and value, strips any surrounding quotes from the value,
 * and stores the variable in the $_ENV superglobal.
 * If the file does not exist, the function returns without doing anything.
 */

function loadEnv($filePath)
{
    if (!file_exists($filePath)) {
        return;
    }

    $file = fopen($filePath, 'r');
    while (($line = fgets($file)) !== false) {
        if (preg_match('/\s*([a-zA-Z_]\w*)\s*=\s*(.+)\s*/', $line, $match)) {
            $name = $match[1];
            $value = $match[2] ?? '';

            $value = preg_replace('/^([\'"])(.*)(\1)$/', '$2', $value);

            $_ENV[$name] = $value;
        }
    }
    fclose($file);
}

loadEnv('.env');
