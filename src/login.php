<?php

/**
 * This script handles the login functionality for the application.
 *
 * It includes the following steps:
 * - Establishes a connection to the database using `serverlogin.php`.
 * - Starts a session to manage user login state.
 * - Processes the login form submission:
 *   - Retrieves the email and password from the POST request.
 *   - Validates the email and password against the database records.
 *   - Checks an additional validation field.
 *   - Sets session variables and redirects to the index page upon successful login.
 * - Displays error messages if the login fails.
 *
 * @global mysqli $conn The database connection object.
 *
 * @package Vetsim
 * @file /Applications/MAMP/htdocs/vetsim/src/login.php
 */

global $conn;

require_once('serverlogin.php');

session_start();

if (isset($_POST["submit-login"])) {
    $email = $_POST["email"];
    $password = $_POST["password"];
    $validation = $_POST["validation"];
    // Prepare the SQL statement
    $error_message = null;
    $sql = "SELECT Email, Password FROM logininfo WHERE Email = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $stmt->store_result();

    $error_message = "";

    // Check if the email exists in the database
    if ($stmt->num_rows === 0) {
        $error_message = "Email not found.";
    } else {
        $stmt->bind_result($storedEmail, $storedPassword);
        $stmt->fetch();

        // Check if the password and validation is correct
        if ($password !== $storedPassword) {
            $error_message = "Invalid password.";
        } elseif ($validation !== '123') {
            $error_message = "Validation is incorrect.";
        } else {
            $_SESSION['user_email'] = $storedEmail;
            $_SESSION['logged_in'] = true;
            header("Location: index.php");
            exit();
        }
    }

    // Close the prepared statement and database connection
    $stmt->close();
    $conn->close();
}
?>


<?php
include_once "header.php";
?>

<link rel="stylesheet" type="text/css" href="./css/landing.css">
<div id="login-form" class="py-6 text-center container">
    <div class="row">
        <div class="col-lg-6 col-md-8 mx-auto">
            <form class="form-signin" method="post">

                <input id="l-email" type="text" name="email" class="form-control" placeholder="Email Address" required autofocus>
                <br>

                <input id="l-passwd" type="password" name="password" class="form-control" placeholder="Password" required>
                <br>
                <input id="l-validation" type="password" name="validation" class="form-control" placeholder="Validation, please input 123" required>
                <br>
                <a href="reset-password.php" id="forget-passwd" class="form-switch-attribute">Forgot password?</a>
                <br>

                <input type="submit" id="l-btn" name="submit-login" class="btn btn-lg btn-success btn-block" value="Login">
                <br>
                <br>
                <?php if (isset($error_message)) { ?>
                    <div class="error-message"><?php echo $error_message; ?></div>
                <?php } ?>


            </form>
        </div>
    </div>
</div>

<?php
include_once "footer.php"
?>