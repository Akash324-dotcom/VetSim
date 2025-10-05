<?php

// kill the cookies
setcookie('access', "", time() - 3600, '/');
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta1/dist/css/bootstrap.min.css" rel="stylesheet"
          integrity="sha384-giJF6kkoqNQ00vy+HMDP7azOuL0xtbfIcaT9wjKHr8RbDVddVHyTfAAsrekwKmP1" crossorigin="anonymous">
    <link href="css/landing.css" rel="stylesheet">
    <!-- Style sheet source directory needs to be modified later  -->
    <script src="https://www.gstatic.com/firebasejs/8.2.7/firebase-app.js"></script>
    <script src="https://www.gstatic.com/firebasejs/8.2.7/firebase-auth.js"></script>
    <title>VetSim</title>
</head>
<body>
<header>
    <nav>
        <h1>
            <a id="VetSimTitle">VetSim</a>
            <a id="header-description"> | The World's First Veterinary Anesthesia Simulator</a>
            <a id="login-btn" type="button" class="list">Login</a>
            <a id="register-btn" type="button" class="list">Register</a>
        </h1>
    </nav>
</header>

<main id="pg-main-content">
    <div id="registration-form" class="py-6 text-center container">
        <div class="row">
            <div class="col-lg-6 col-md-8 mx-auto">

                <form class="form-signin">
                    <!-- register form  -->
                    <!-- Bootstrap Login form used from example on getbootstrap.com,
                        available here: https://getbootstrap.com/docs/4.0/examples/sign-in/
                    -->
                    <div id="register-error-msg" class="error-msg">Sign up failed</div>
                    <input id="i-email" type="email" class="form-control" placeholder="Email Address" required>
                    <br>
                    <!-- <input id="i-uname" type="text" class="form-control" placeholder="Username" required>
                    <br> -->
                    <input id="i-passwd" type="password" class="form-control" placeholder="Password" required>
                    <br>
                    <input id="i-cpasswd" type="password" class="form-control" placeholder="Confirm Password" required>
                    <br>
                    <a id="switch-to-login" class="form-switch-attribute">Already have an account?</a>
                    <br>
                    <input id="i-btn" type="button" class="btn btn-lg btn-success btn-block" value="Sign up"
                           onclick="Registration()">
                    <!-- call the function after clicked  -->
                </form>
            </div>
        </div>
    </div>


    <div id="login-form" class="py-6 text-center container">
        <div class="row">
            <div class="col-lg-6 col-md-8 mx-auto">
                <form class="form-signin">
                    <!-- login form  -->
                    <!-- Bootstrap Login form used from example on getbootstrap.com,
                        available here: https://getbootstrap.com/docs/4.0/examples/sign-in/
                    -->
                    <div id="login-error-msg" class="error-msg">Login Failed</div>
                    <input id="l-email" type="email" class="form-control" placeholder="Email Address" required
                           autofocus>
                    <br>
                    <input id="l-passwd" type="password" class="form-control" placeholder="Password" required>
                    <br>
                    <a id="forget-passwd" class="form-switch-attribute">Forgot password?</a>
                    <br>
                    <input type="button" id="l-btn" name="submit-login" class="btn btn-lg btn-success btn-block"
                           value="Login" onclick="location.href='index.php#'">
                </form>
            </div>
        </div>
    </div>

    <div id="reset-passwd-form" class="py-6 text-center container">
        <div class="row">
            <div class="col-lg-6 col-md-8 mx-auto">
                <form class="form-signin">
                    <!-- login form  -->
                    <!-- Bootstrap Login form used from example on getbootstrap.com,
                        available here: https://getbootstrap.com/docs/4.0/examples/sign-in/
                    -->
                    <div id="reset-passwd-msg" class="error-msg"></div>
                    <input id="r-email" type="text" class="form-control" placeholder="Email Address" required autofocus>
                    <br>
                    <input id="r-btn" type="button" class="btn btn-lg btn-success btn-block" value="Reset"
                           onclick="ResetPasswd()">
                    <!-- call the function after clicked  -->
                </form>
            </div>
        </div>
    </div>
</main>

<footer>
    <script>
        var currDate = new Date().getFullYear();

        document.write('Copyright &copy; ' + currDate + ' Anesthesia Simulator Project - All rights reserved')
    </script>
</footer>
<script src="js/auth.js"></script>
<!-- <script src="js/cookie.js"></script> -->
<script src="js/landing.js"></script>
</body>
</html>