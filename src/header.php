<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        
        // Importing bootstrap library
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet"
            integrity="sha384-GLhlTQ8iRABdZLl6O3oVMWSktQOp6b7In1Zl3/Jr59b6EGGoI1aFkw7cmDA6j6gD" crossorigin="anonymous">
        
        // Importing bootstrap library
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"
            integrity="sha384-w76AqPfDkMBDXo30jS1Sgez6pr3x5MlQ1ZAGC+nuZB+EYdgRZgiwxhTBTkF7CXvN"
            crossorigin="anonymous">
        </script>

        // Importing css file for the landing page
        <link href="css/landing.css" rel="stylesheet">

        <!-- Style sheet source directory needs to be modified later  -->
        <script src="https://www.gstatic.com/firebasejs/8.2.7/firebase-app.js"></script>
        <script src="https://www.gstatic.com/firebasejs/8.2.7/firebase-auth.js"></script>
        
        <title>VetSim</title>
    </head>
    
    <body>
        <header>
            <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
                <div class="container">
                    <a class="navbar-brand" href="#">Vet Simulator</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive"
                            aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarResponsive">
                        <ul class="navbar-nav ms-auto">
                            <li class="nav-item active">
                                <?php
                                    // Get the value of the "page" argument from the URL
                                    $arg = isset($_GET['page']) ? $_GET['page'] : '';

                                    // Check the value of the "page" argument
                                if ($arg == "login") {
                                    // If the page is "login", show the "Register" link
                                    echo "<a class='nav-link' href='register.php?page=register' id='register-btn'>Register</a>";
                                } elseif ($arg == "register") {
                                    // If the page is "register", show the "Login" link
                                    echo "<a class='nav-link' href='login.php?page=login' id='login-btn'>Login</a>";
                                } else {
                                    // If the page is neither "login" nor "register", show the "Login" link
                                    echo "<a class='nav-link' href='login.php?page=login' id='login-btn'>Login</a>";
                                }
                                ?>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>