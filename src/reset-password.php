<?php
    error_reporting(0); // Disable error reporting for warnings
    include_once "header.php";
    require_once 'serverlogin.php';
?>

<div id="reset-passwd-form" class="py-6 text-center container">
    <div class="row">
        <div class="col-lg-6 col-md-8 mx-auto">
            <form class="form-signin" method="post" action="">
                <!-- reset password form  -->
                <!-- Bootstrap Login form used from example on getbootstrap.com,
                    available here: https://getbootstrap.com/docs/4.0/examples/sign-in/
                -->
                <input id="r-email" type="email" class="form-control" name="email" placeholder="Emai Address" required autofocus>
                <br>
                <?php
                if ($_SERVER["REQUEST_METHOD"] == "POST") {
                    // Retrieve email and passwords from POST request
                    $email = $_POST["email"];
                    $password = $_POST["new-password"] ?? null;
                    $cpassword = $_POST["confirm-password"] ?? null;

                    // Check if passwords are set and match
                    if ($password && $password === $cpassword) {
                        // Update password in the database
                        $stmt = $conn->prepare("UPDATE logininfo SET Password = ? WHERE Email = ?");
                        $stmt->bind_param("ss", $password, $email);
                        $stmt->execute();
                        echo "<p style='color:white; text-align:center'>Password updated successfully! Please head to the <a href='login.php'>login page</a></p>";
                    } else {
                        // Check if the email exists in the database
                        $stmt = $conn->prepare("SELECT * FROM logininfo WHERE email = ?");
                        $stmt->bind_param("s", $email);
                        $stmt->execute();
                        $result = $stmt->get_result();

                        if ($result->num_rows > 0) {
                            // Display password fields if email exists
                            echo '<input id="input1" type="password" class="form-control" name="new-password" placeholder="New Password" required>';
                            echo '<br>';
                            echo '<input id="input2" type="password" class="form-control" name="confirm-password" placeholder="Confirm Password" required>';
                            echo '<br>';
                        } else {
                            // Display error message if email does not exist
                            echo '<script>window.name = "User does not exist"; alert("Oops! looks like you are not registered for this tool, please register");</script>';
                            echo "<br><p style='color:white; text-align:center'>Not a member? <a href='register.php'>Register Here</a></p>";
                        }
                    }
                }
                ?>
                <button id="r-btn" type="submit" class="btn btn-lg btn-success btn-block" name="submit">Reset</button>
            </form>
        </div>
    </div>
</div>

<?php
    include_once "footer.php";
?>
