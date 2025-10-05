<?php

$secret_token = 'izxipKoaBqv1jrKXLJN61HB5tyY41rZn';

// Check for a HTTP_X_GITLAB_TOKEN header (the name of the header GitLab uses)
if (!isset($_SERVER['HTTP_X_GITLAB_TOKEN'])) {
    die('Forbidden - No token header set');
}

// Check if the header matches your secret token
if ($_SERVER['HTTP_X_GITLAB_TOKEN'] !== $secret_token) {
    die('Forbidden - Wrong token');
}

// Execute the git pull command
$repo_path = '/var/www/html/vetsim';
shell_exec("cd $repo_path && git checkout development");
$output = shell_exec("git pull origin development");
echo $output;
