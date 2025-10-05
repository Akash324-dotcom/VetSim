<?php
    error_reporting(0); // Disable error reporting for warnings
    include_once 'serverlogin.php';
    include_once "header.php";
?>

<div id="registration-form" class="py-6 text-center container">
    <div class="row">
        <div class="col-lg-6 col-md-8 mx-auto">
            <form class="form-signin" method="post" action="">
                <!-- register form  -->
                <!-- Bootstrap Login form used from example on getbootstrap.com,
                    available here: https://getbootstrap.com/docs/4.0/examples/sign-in/
                -->
                <div id="register-error-msg" class="error-msg">Sign up failed</div>
                <input id="i-email" type="text" name="email" class="form-control" placeholder="netID@dal.ca" required>

                <br>

                <input id="i-passwd" type="password" name="passwd" class="form-control" placeholder="Password" required>

                <br>

                <input id="i-cpasswd" type="password" name="cpasswd" class="form-control" placeholder="Confirm Password" required>

                <br>

                <a href="login.php" id="switch-to-login" class="form-switch-attribute">Already have an account?</a>

                <br>
                
                <input id="i-btn" type="submit" class="btn btn-lg btn-success btn-block" name="register" value="Sign up">
            </form>
        </div>
    </div>
</div>

<?php
if (isset($_POST["register"])) {
    // Validating the password from the user
    $password = $_POST["passwd"];
    $validRegexPassword = '/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,16}/';
    $validPassword = preg_match($validRegexPassword, $password);

    // Validating the email from the user
    $email = $_POST["email"];
    $validRegexEmail = '/\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/';
    $validEmail = preg_match($validRegexEmail, $email);

    //function to validate email domain as Dal emails only
    function validateDomain($enteredEmail, $dalDomain)
    {
        //converting email to lower case
        $enteredEmail = strtolower($enteredEmail);
        $domain = substr(strrchr($enteredEmail, "@"), 1);

        return $domain === $dalDomain;
    }


    $cpassword = $_POST["cpasswd"];
    $domain = 'dal.ca';  // required domain for email registration

    //validating the domain dal.ca
    if (validateDomain($email, $domain)) {
        if ($password == $cpassword) {
            // Checking if the email and password are valid
            if ($validPassword == 1 && $validEmail == 1) {
                header("Location: login.php");
                $sql = "INSERT INTO logininfo (Email, Password) VALUES ('$email','$password')";
                if ($conn->query($sql) === true) {
                    header('Location:login.php');
                }
            } else {
                // Error messages for invalid email and password
                if ($validEmail == 0) {
                    echo "<p style='color:red; text-align:center'>Invalid Email</p>";
                } else {
                    echo "<p style='color:red; text-align:center'>Enter a password with at least 1 captial letter, 1 small letter, 1 special character and 1 number</p>";
                }
            }
        } else {
            // Error message for different password
            echo "<p style='color:red; text-align:center'>Different password</p>";
        }
    } else {
        // Error message for invalid domain
        echo '<script>window.name = "Registeration Failed"; alert("Please enter your Dalhousie email address (netID@dal.ca)");</script>';
    }
}
?>

<?php
    include_once "footer.php";
?>
