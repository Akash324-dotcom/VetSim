<?php

//prevent user reaching to the includes folder
session_start();
header("Location: ../index.php");
die();
