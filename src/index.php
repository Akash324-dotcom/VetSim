<?php
require_once "serverlogin.php";

//website redirection : header to Login.php before index.php
session_start();

// Check if the user is not logged in
// if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
//     // Redirect to the login page
//     header("Location: login.php");
//     exit;
// }

// if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['logout'])) {
//     // Destroy the session
//     session_destroy();
//     // Unset all session variables
//     session_unset();
//     // Redirect to the login page
//     header("Location: login.php");
//     exit();
// }

// Get drug or fluid datas from the add/fluid page and update to the database
if (isset($_POST["add-drug"])) {
    $selectedOption = $_POST["option"];
    if ($selectedOption === "123") {
        $drugName = $_POST["drug-name"];
        $drugDes = $_POST["drug-description"];
        $sql = "INSERT INTO druginfo (DrugName, Description) VALUES ('$drugName','$drugDes') ON DUPLICATE KEY UPDATE Description = VALUES(Description)";
    }
    if ($selectedOption === "234") {
        $drugName = $_POST["drug-name"];
        $drugDes = $_POST["drug-description"];
        $sql = "INSERT INTO fluidinfo (FluidName, Description) VALUES ('$drugName','$drugDes') ON DUPLICATE KEY UPDATE Description = VALUES(Description)";
    }

    if ($conn->query($sql) === true) {
        header("Location:index.php");
    }
    unset($_POST);
} elseif (isset($_POST["edit-drug-dose"])) {
    // Get datas from the drug dosage page and update to the database
    $selectedType = $_POST["option"];
    // If "Add Dosage" is selected
    if ($selectedType === "1") {
        $selectedDrug = $_POST["drug-select"];
        $dose = $_POST["drug-dose"];
        $sql = "INSERT INTO drugdoses (DrugDoseName, Dose) VALUES ('$selectedDrug','$dose')";
    }
    // If "Remove Dosage" is selected
    else {
        $selectedDrug = $_POST["drug-select"];
        $dose = $_POST["drug-dose"];
        $sql = "DELETE FROM drugdoses WHERE DrugDoseName = '$selectedDrug' AND Dose = '$dose'";
    }

    if ($conn->query($sql) === true) {
        header("Location:index.php");
    }
    unset($_POST);
} elseif (isset($_POST["edit-fluid-dose"])) {
    // Get datas from the fluid dosage page and update to the database
    $selectedType = $_POST["option"];
    // If "Add Dosage" is selected
    if ($selectedType === "3") {
        $selectedFluid = $_POST["fluid-select"];
        $dose = $_POST["fluid-dose"];
        $sql = "INSERT INTO fluiddoses (FluidDoseName, Dose) VALUES ('$selectedFluid','$dose')";
    }

    // If "Remove Dosage" is selected
    else {
        $selectedFluid = $_POST["fluid-select"];
        $dose = $_POST["fluid-dose"];
        $sql = "DELETE FROM fluiddoses WHERE FluidDoseName = '$selectedFluid' AND Dose = '$dose'";
    }

    if ($conn->query($sql) === true) {
        header("Location:index.php");
    }
    unset($_POST);
}
?>


<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PetMed</title>

    <!--Bootstrap CDN-->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-GLhlTQ8iRABdZLl6O3oVMWSktQOp6b7In1Zl3/Jr59b6EGGoI1aFkw7cmDA6j6gD" crossorigin="anonymous">
    <link href="css/main.css" rel="stylesheet">

    <!-- J Query CDN-->
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js"></script>

    <!-- J Query CDN-->
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js"></script>

    <script src="https://kit.fontawesome.com/3a60cdc76d.js" crossorigin="anonymous"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.3.1/jquery.min.js"></script>
    <script src="https://cdn.plot.ly/plotly-latest.min.js"></script>

    <!--Bootstrap JavaScript CDN-->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js" integrity="sha384-w76AqPfDkMBDXo30jS1Sgez6pr3x5MlQ1ZAGC+nuZB+EYdgRZgiwxhTBTkF7CXvN" crossorigin="anonymous"></script>
    <script src="js/navMenu.js"></script>
    <script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=629d2dfb4ed0f6528a33441d" integrity="sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    <script src="js/DrugInfo.js"></script>
    <script src="js/FluidInfo.js"></script>

    <script type="module">
        import csvtojsonConverter from 'https://cdn.jsdelivr.net/npm/csvtojson-converter@2.0.4/+esm';
        window.csvtojsonConverter = csvtojsonConverter.csvToJson;
    </script>


    <!-- DropZone.js -->
    <script src="https://unpkg.com/dropzone@6.0.0-beta.1/dist/dropzone-min.js"></script>
    <link href="https://unpkg.com/dropzone@6.0.0-beta.1/dist/dropzone.css" rel="stylesheet" type="text/css" />
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>

<body>

    <!-- Tutorial Modal -->
    <div id="tutorialModal" class="modal fade" tabindex="-1" aria-labelledby="tutorialModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content" style="background-color: #202020; border: 3px solid #6D7FCC; border-radius: 20px;">
                <div class="modal-header" style="color: white; background-color: #6D7FCC;">
                    <h5 class="modal-title" id="tutorialModalLabel" style="font-size: 1.8rem;">Step 1: Welcome to PetMed</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" style="background-color: white;"></button>
                </div>
                <div class="modal-body" style="font-size: 1.2rem; color: white;">
                    <p id="tutorialContent">Welcome to PetMed.</p>
                </div>
                <div class="modal-footer d-flex justify-content-between" style="border-top: none;">
                    <button type="button" id="prevButton" class="btn btn-outline-light" disabled style="border: 2px solid #6D7FCC; border-radius: 50px;">Previous</button>
                    <button type="button" id="nextButton" class="btn btn-primary" style="background-color: #6D7FCC; border-radius: 50px;">Next</button>
                    <button type="button" class="btn btn-danger" data-bs-dismiss="modal" style="border-radius: 50px;">Close</button>
                </div>
            </div>
        </div>
    </div>

    <script>
        $(document).ready(function() {
            // Tutorial steps
            const steps = [{
                    title: 'Step 1: Welcome to PetMed',
                    content: 'Welcome to PetMed. This platform allows you to simulate real-world scenarios involving patient care.'
                },
                {
                    title: 'Step 2: Cases Section',
                    content: 'The Cases section is where you can find different types of scenarios to simulate. Once clicked, you can start the simulation.'
                },
                {
                    title: 'Step 3: Graph Monitor',
                    content: 'The Graph Monitor is used to display the graphs that help observe changes in vital signs during the simulation.'
                },
                {
                    title: 'Step 4: Admin Panel',
                    content: 'The Admin Panel allows you to input additional cases for simulation. You can customize and add new scenarios here.'
                }
            ];

            let currentStep = 0;

            // Function to update modal content
            function updateModal(step) {
                $('#tutorialModalLabel').text(steps[step].title);
                $('#tutorialContent').text(steps[step].content);
                $('#prevButton').prop('disabled', step === 0); // Disable Previous button on the first step
                $('#nextButton').text(step === steps.length - 1 ? 'Finish' : 'Next'); // Change "Next" to "Finish" on last step
            }

            // Initialize the first step when the modal opens
            updateModal(currentStep);

            // Next button click
            $('#nextButton').click(function() {
                if (currentStep < steps.length - 1) {
                    currentStep++;
                    updateModal(currentStep);
                } else {
                    $('#tutorialModal').modal('hide'); // Close modal when tutorial ends
                }
            });

            // Previous button click
            $('#prevButton').click(function() {
                if (currentStep > 0) {
                    currentStep--;
                    updateModal(currentStep);
                }
            });

            // Show the modal when the "Tutorial" link is clicked
            $('#tutorialLink').click(function(event) {
                event.preventDefault(); // Prevent the default link behavior
                currentStep = 0; // Reset to the first step
                updateModal(currentStep); // Initialize content
                $('#tutorialModal').modal('show'); // Show the modal
            });
        });
    </script>


    <!-- Wrapper Div -->
    <div class="wrapper">
        <?php
        //  Requires serverlogin.php to be within code due to vital database information stored
        require_once 'serverlogin.php';

        //  Variables created to store data pulled from database. In this case it stores the description on the homepage and the image on the main page.
        $patientName;
        $patientGender;
        $patientBreed;
        $patientProcedure;
        $patientSpecies;
        $patientAge;
        $patientWeight;
        $patientPicture;
        $patientID;

        // Querying the About database
        $sql = "SELECT * FROM patientinfo";
        $result = $conn->query($sql);

        /*
                Determines if the About database is populated or if the database is empty.
                If the database is populated and has atleast one row then it then grabs data until its empty.
                */
        $patients = array();
        while ($row = mysqli_fetch_array($result)) {
            // Pulls data from database and stores it as variable
            $patients[] = $row;
        }
        ?>

        <!-- Sidebar  -->
        <nav id="sidebar">
            <div class="sidebar-header">
                <h2>PetMed</h2>
            </div>

            <ul class="list-unstyled components">
                <li>
                    <a href="#" id="mainpage" class="mainpage">Cases</a>
                </li>
                <li>
                    <a href="#" id="graph-page" class="graph-page">Graph Monitor</a>
                </li>
                <li>
                    <a href="#" id="adminpage" class="adminpage">Admin Panel</a>
                </li>

                <li>
                    <a href="#" id="tutorialLink" class="tutorial-link">Tutorial</a>
                </li>
            </ul>

            <div class="container">
                <div class="row">
                    <div class="col-md-6 mx-auto">
                        <div class="d-flex flex-column align-items-center">
                            <ul class="list-unstyled CTAs">


                                <div class="simulator-dashboard-groups" id="settingstab" style="display:none"></div>
                                <!-- <div class="simulator-dashboard-groups" id="settingstab" style="display:none"></div> -->

                                <li>
                                    <h5 id="message-warning"> Please select a case before starting the simulation </h5>
                                    <a href="#" class="download h1 u-button-disabled" id="startSimulation" onclick="startCase(); document.getElementById('message-warning').style.display='none';">Start Simulation</a>
                                </li>
                                <li>
                                    <a href="#" class="download h1 u-button-disabled" id="endSimulation" onclick="endSimulation()">End Simulation</a>
                                </li>
                                <li>
                                    <a href="#" class="download h1 u-button-disabled" id="restartSimulation" onclick="window.location.href=''">Restart Simulation</a>
                                </li>
                                <li>
                                    <a href="#" id="BackToMain" class="download h1" onclick="showMainPage()" style="display:none">Back To Main</a>
                                </li>
                            </ul>
                        </div>

                        <!-- Commented out for redundancy/undefined purpose.
                                <div class="simulator-dashboard-groups" id="settingstab" style="display:none"></div> 
                            -->

                        <ul class="list-unstyled">
                            <li class="d-flex align-items-center h2">
                                <b>
                                    <label id="minutes">00</label>:<label id="seconds">00</label>
                                </b>
                            </li>
                        </ul>
                    </div> <!-- Col Div End -->
                </div> <!-- Row Div End -->
            </div> <!-- Container Div End -->
        </nav> <!-- Siderbar Nav End -->

        <!-- Page Content  -->
        <div id="content">

            <!--Menu Toggle and Log out Button-->
            <nav class="navbar navbar-expand-lg navbar-light">
                <div class="container-fluid" style="display: flex; align-items: center; justify-content: left;">
                    <button type="button" id="sidebarCollapse" class="navButton" style="margin: 0px 68vw 0px 0px" aria-label="Toggle Sidebar">
                        <i class="fas fa-align-left"></i>
                        <span></span>
                    </button>
                    <form method="post" action="">
                        <input type="submit" class="navButton" name="logout" value="Logout">
                    </form>
                </div>
            </nav>


            <!-- Parent Div for everything on the main page window, which contains panels -->
            <div id="simulation">

                <!-- Parent Container for all panels -->
                <div class="container">

                    <!-- Parent row for all panels, except Admin -->
                    <div class="row main-panels">

                        <!-- Patient Column -->
                        <div class="col-md-6 my-2">

                            <!-- Patient Container -->
                            <div id="patient" class="container patientData">
                                <h4 class="text-white">Patient Data</h4>
                                <div class="row my-3" style="margin:auto">

                                    <div id="info" class="text-dark bg-light caseData ">
                                        <?php
                                        $info = "SELECT * FROM patientinfo LIMIT 1";
                                        $result = $conn->query($info);
                                        while ($row = $result->fetch_assoc()) {
                                            $name = $row['PatientName'];
                                            $procedure = $row['Procedure'];
                                            $age = $row['Age'];
                                            $gender = $row['Gender'];
                                            $species = $row['Species'];
                                            $breed = $row['Breed'];
                                            $weight = $row['Weight'];
                                            $Picture = $row['Picture'];
                                        }
                                        ?>

                                        <!--Image div for displaying patient photo-->
                                        <div class="col-xl-8 patient-image-container" style="overflow:hidden">
                                            <?php
                                            echo "<img src = 'assets/img/Patient1.png' alt='patient-image' img style='width:100%;object-fit:contain; border:5px solid white; margin:auto; 
                                                    display: block;' loading='eager' id='animal-picture'>"
                                            ?>
                                        </div>

                                        <div class="container">
                                            <p style="font-family:sans-serif" class="text-dark">
                                                <u><b>Name: </b></u> <b id="animal-name"><?php echo $name; ?></b>
                                            </p>
                                            <p style="font-family:sans-serif" class="text-dark">
                                                <u><b>Procedure: </b></u> <b id="animal-procedure"><?php echo $procedure; ?></b>
                                            </p>
                                            <p style="font-family:sans-serif" class="text-dark">
                                                <u><b>Age: </b></u> <b id="animal-age"><?php echo $age; ?></b>
                                            </p>
                                            <p style="font-family:sans-serif" class="text-dark">
                                                <u><b>Gender: </b></u> <b id="animal-gender"><?php echo $gender; ?></b>
                                            </p>
                                            <P style="font-family:sans-serif" class="text-dark">
                                                <u><b>Species: </b></u> <b id="animal-species"><?php echo $species; ?></b>
                                            </p>
                                            <p style="font-family:sans-serif" class="text-dark">
                                                <u><b>Breed: </b></u> <b id="animal-breed"><?php echo $breed; ?></b>
                                            </p>
                                            <p style="font-family:sans-serif" class="text-dark">
                                                <u><b>Weight: </b></u> <b id="animal-weight"><?php echo $weight; ?></b>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <h4 class="text-white">Case Data</h4>
                                <div class="text-dark bg-light caseData">
                                    <p>
                                        When this patient simulation is started you can assume the described patient selected
                                        has been sedated with Dexmedetomidine, Ketamine, and Hydromorphone via the
                                        intramuscular route. The patient has had an IV catheter placed, the patient is on IV
                                        crystalloid fluid therapy at 5 ml/kg/hr (delivered via fluid pump), has been safely
                                        induced (with Propofol) and intubated, is prepped and is commencing the procedure
                                        stated in their description.
                                    </p>

                                    <p>
                                        For monitoring equipment, you have a multi-parameter monitor which provides you with
                                        ECG, ETCO2, NIBP, pulse-oximetry, and temperature.
                                    </p>

                                    <p>
                                        As the simulation runs, you have access to common interventions seen during your
                                        schooling. You can select interventions as you feel they are appropriate based off
                                        patient vitals. Observe changes as they happen. Consider if they are what you
                                        expected. It is possible to ‘kill’ the patient with inappropriate selections.
                                    </p>

                                    <u>Remember this is not a graded exercise.</u>

                                    <p>
                                        This is to help prepare you with what to expect during live patient clinical labs.
                                        You are encouraged to run these scenarios as you study on your time. Please contact
                                        me with questions at <a href="mailto: amy.birchall@dal.ca">amy.birchall@dal.ca</a>
                                    </p>
                                </div>
                            </div> <!-- Patient Container Div End -->
                        </div> <!-- Patient Col Div End -->

                        <!--Cases Panel Column-->
                        <div class="col-md-5 my-2 main-panels">
                            <div class="Cases" id="dashboardtab">
                                <div class="title d-flex justify-content-between pt-3 px-4">
                                    <h4 class="selectTitle text-white">Select a Case</h4>
                                    <h4 class="selectTitle text-white" id="selectedCase">
                                        Case: <div id="selectedCaseNumber"></div>
                                    </h4>
                                </div>

                                <div class="card-deck">
                                    <?php
                                    $id;
                                    $allNames = "SELECT * FROM patientinfo";
                                    $result = $conn->query($allNames);
                                    while ($row = $result->fetch_assoc()) {
                                        $id = $row['PatientID'];
                                        $name = $row['PatientName'];
                                        $image = "assets/img/Patient" . $id . ".png";
                                        echo "<div id='" . $id . "' class='card my-2 mx-4' data-case='" . $id . "' onclick='changeCase(" . $id . ", \"" . $image . "\")'>
                                            <div class='card-body cursor-pointer'>
                                                <h5 class='card-title'>Case " . $id . "</h5>
                                                <h5 class='card-title'>Name: " . $name . "</h5>
                                            </div>
                                        </div>";
                                    }
                                    ?>
                                </div>
                                <br>
                            </div> <!-- Cases Div End -->
                        </div> <!-- Cases Panel Div End -->


                        <!--Column containing Drugs and Fluids panel-->
                        <div class="simulator-dashboard-groups FluidDrugColumn col-md-4 " id="FluidDrugColumn" style="display:none; ">
                            <div class="container FluidDrugContainer">

                                <!--Fluid Panel row-->
                                <div class="panel" id="fluid-panel">
                                    <h1 class="panel-title">Fluid</h1>
                                    <br>
                                    <br>
                                    <h4 class="panel-sub-title">Fluid Administration Orders:</h4>
                                    <div class="select">
                                        <!--Fluid Type Drop Down-->
                                        <select class="drop-down" id="drop-down-menu-fluids">
                                            <option value="0">-------Select-------</option>
                                            <!--Gets fluid information based on chosen dropdown-->
                                            <?php
                                            $query = "SELECT * FROM fluidinfo";
                                            $result = $conn->query($query);
                                            if (mysqli_num_rows($result) > 0) {
                                                while ($row = $result->fetch_assoc()) {
                                                    $fluid_id = $row['FluidID'];
                                                    $fluid_name = $row['FluidName'];
                                                    $fluid_des = $row['Description'];
                                                    //displays HTML markup in HereDoc, Fluid Options using queried data
                                                    echo <<<DATA
                                                                <option value="$fluid_id">$fluid_name</option>
                                                                DATA;
                                                }
                                            } else {
                                                echo "There are no Fluid rows";
                                            }
                                            ?>
                                        </select>
                                    </div>

                                    <hr>
                                    <h4 class="panel-sub-title">Fluid Doses:</h4>
                                    <div class="select">
                                        <!--Dose Drop down-->
                                        <select class="drop-down" id="drop-down-menu-doses-fluid">
                                            <option value="0">-------Select-------</option>
                                            <option value="1">1</option>
                                        </select>
                                    </div>
                                    <hr>

                                    <!--button to expand information panel-->
                                    <p>
                                        <button class="information-btn" id="fluid-info" type="button" data-bs-toggle="collapse" data-bs-target="#fluid-message" aria-expanded="false" aria-controls="fluid-message">
                                            Fluid Information
                                        </button>
                                    </p>

                                    <div class="collapse" id="fluid-message">
                                        <p>
                                            Please select a Fluid from the Dropdown
                                        </p>
                                    </div>
                                    <button class="button-submit-selection" id="button-submit-fluids">Submit</button>
                                </div> <!--Fluids panel ends-->

                                <!--Drugs panel Column-->
                                <div class="panel" id="drug-panel">
                                    <h1 class="panel-title">Drugs</h1>
                                    <Br>
                                    <Br>
                                    <h4 class="panel-sub-title">Drug Administration Orders:</h4>
                                    <div class="select" label="First_DropDown">
                                        <select class="drop-down" id="drop-down-menu-drugs">
                                            <option value="0">-------Select-------</option>

                                            <!--Gets Drug information based on chosen dropdown-->
                                            <?php
                                            $query = "SELECT * FROM druginfo";
                                            $result = $conn->query($query);
                                            if (mysqli_num_rows($result) > 0) {
                                                while ($row = $result->fetch_assoc()) {
                                                    $drug_id = $row['DrugID'];
                                                    $drug_name = $row['DrugName'];
                                                    $drug_des = $row['Description'];
                                                    //displays HTML markup in HereDoc, Drug Options using queried data
                                                    echo <<<DATA
                                                                <option value="$drug_id">$drug_name</option>
                                                                DATA;
                                                }
                                            } else {
                                                echo "NO Drugs selected ";
                                            }
                                            ?> <!--php ends-->
                                        </select>
                                    </div>

                                    <hr>
                                    <h4 class="panel-sub-title">Drug Doses:</h4>
                                    <div class="select" label="Second_DropDown">
                                        <select class="drop-down" id="drop-down-menu-doses-drugs">
                                            <option value="">-------Select-------</option>
                                        </select>
                                    </div>

                                    <hr>
                                    <p> <!--button to expand information panel-->
                                        <button class="information-btn" id="drug-info" type="button"
                                            data-bs-toggle="collapse" data-bs-target="#collapseExample"
                                            aria-expanded="false" aria-controls="collapseExample">
                                            Drug Information
                                        </button>
                                    </p>

                                    <div class="collapse" id="collapseExample">
                                        <p>Please select a Drug from the Dropdown</p>
                                    </div>

                                    <div id="drug-intervention-message" class="info-expand">
                                        <!-- <p> We use this to support blood pressure. A ‘bolus’ (a defined amount given over a defined period) is given when a patient has low blood pressure.  For the purposes of this project a bolus will be given over approximately 15 minutes. Be the end of the bolus we should see an elevation in NIBP (non-invasive blood pressure). The three parameters we work with are systolic, diastolic, and mean arterial pressure. This is presented numerically as SYS/DIA/MAP so, for example (114/67/78 respectively). After a fluid bolus is completed, we should see an elevation of approximately 5 – 10 points in each those parameters  </p> -->
                                    </div>

                                    <button class="button-submit-selection" id="button-submit-drugs">Submit</button>
                                    <script>
                                        document.getElementById('button-submit-drugs').addEventListener('click', function() {
                                            // Get the text content of the selected drug and dose options
                                            let selectedDrug = document.getElementById('drop-down-menu-drugs').options[document.getElementById('drop-down-menu-drugs').selectedIndex].text;
                                            let selectedDose = document.getElementById('drop-down-menu-doses-drugs').options[document.getElementById('drop-down-menu-doses-drugs').selectedIndex].text;

                                            // Call the function in your other JavaScript file with text values
                                            setDrugAndDose(selectedDrug, selectedDose);
                                        });
                                    </script>
                                </div> <!-- Drug panel row ends -->
                            </div> <!-- Container ends -->
                        </div> <!-- Fluid and Drug column ends -->

                        <!-- Graph Panel Column -->
                        <div class="col-md-8" id="graphPanel" style="display: none;">
                            <div class="monitor-container text-white flex-column" id="graphMonitor" style="background-color: #545351; border: 5px solid #4D4D4D; padding: 20px; margin: 15px 0px 0px 0px;">


                                <!-- ECG -->
                                <h1>Monitor Panel</h1>
                                <!-- <br> -->

                                <div class="container-fluid">
                                    <div class="row">
                                        <div class="col-md-4" style="margin: 50px 0px 15px 0px;">
                                            <div class="d-flex justify-content-between" style="background-color: #364FB5; color: white; padding: 15px; border: 5px solid #121111;">
                                                <h6 class="monitor-box-title-top">ECG</h6>
                                                <div class="d-inline-block" id="ecg-number" style="color: #0DF825; font-size: 2.5rem;">
                                                    <b>80</b>
                                                </div>
                                                <!-- changed the div to h6  -->
                                                <h6 class="monitor-box-title-right d-inline-block">BPM</h6>
                                            </div>
                                        </div>

                                        <div class="col-md-8">
                                            <div class="monitor-container text-white" id="graphMonitor">
                                                <!-- ECG php import -->
                                                <canvas id="ecgChart" width="400" height="200"></canvas> <!-- New ECG Chart Canvas -->
                                            </div>
                                        </div>

                                    </div>
                                    <div class="row">
                                        <div class="col-md-4" style="margin: 50px 0px 0px 0px;">
                                            <!-- SPO2 Section -->
                                            <div class="d-flex justify-content-between " style="background-color: #364FB5; color: white; padding: 15px; border: 5px solid #121111;">

                                                <h6 class="monitor-box-title-top">SPO2</h6>
                                                <div class="d-inline-block" id="spo2-number" style="color: #FFC0CB; font-size: 2.5rem;">
                                                    <b>80</b>
                                                </div>
                                                <!-- changed the div to h6 -->
                                                <h6 class="monitor-box-title-right d-inline-block">%</h6>
                                            </div>
                                        </div>
                                        <div class="col-md-8">

                                            <div class="monitor-container" style="margin: 15px 0px 0px 0px">
                                                <canvas id="spo2Chart" width="400" height="200"></canvas> <!-- New SPO2 Chart Canvas -->
                                            </div>
                                        </div>
                                    </div>

                                    <!-- EtCO2 -->
                                    <div class="row">
                                        <!-- EtCO2 Section -->


                                        <div class="col-md-4" style="margin: 50px 0px 0px 0px;">
                                            <div class="bg-grey text-white p-3 rounded position-relative" style="background-color: #364FB5; color: white; padding: 15px; border: 5px solid #121111;">
                                                <!-- EtCO2 Header -->
                                                <div class="d-flex justify-content-between">
                                                    <h6 class="monitor-box-title-left">EtCO2</h6>
                                                    <h6 class="monitor-box-title-right">mmHg</h6>
                                                </div>

                                                <!-- EtCO2 Value Centered -->
                                                <div class="d-flex justify-content-center mt-3">
                                                    <div id="etco2-number" style="color: #03DBE9; font-size: 2.5rem;">
                                                        <b>80</b>
                                                    </div>
                                                </div>

                                                <!-- RR Value Positioned at Bottom Left -->
                                                <div class="position-absolute" style="bottom: 10px; left: 10px;">
                                                    <div class="monitor-box-RR">RR</div>
                                                    <div id="rr-number" class="monitor-box-RR-Num" style="color: #03DBE9; font-size: 1.5rem;">
                                                        <b>50</b>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-8" style="margin: 15px 0px 0px 0px">
                                            <div class="monitor-container sm-secondary p-4 text-white">
                                                <canvas id="etco2Chart" width="400" height="200"></canvas> <!-- New EtCO2 Chart Canvas -->
                                            </div>
                                        </div>

                                    </div>


                                    <!-- Temp and NIBP-->
                                    <div class="row">
                                        <div class="monitor-container row mt-4" style="margin: 0px 10px 0px 0px">
                                            <!-- Temp -->
                                            <div class="col-md-12 d-flex flex-column align-items-center justify-content-center bg-grey text-white p-3 rounded " style="background-color: #364FB5; color: white; padding: 15px; border: 5px solid #121111;">
                                                <h6 class="monitor-box-title-left">Temp</h6>
                                                <div class="d-inline-block" id="temp-number" style="color: #D3B9DF; font-size: 2.0rem;">
                                                    <b>37.7</b>&#8451;
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    <!-- NIBP -->

                                    <div class="monitor-container row mt-3">

                                        <div class="col-md-12 bg-grey text-white p-3 rounded" style="background-color: #364FB5; color: white; padding: 15px; border: 5px solid #121111;">
                                            <div class="d-flex justify-content-between">
                                                <h6 class="monitor-box-title-left">NIBP</h6>
                                                <h6 class="monitor-box-title-left">mmHg</h6>
                                            </div>

                                            <div class="d-flex justify-content-center" id="nibp-value">
                                                <div id="nibp-value1" class="px-4" style="font-size: 2.0rem;"><b>91</b></div>
                                                <div id="nibp-value2" class="px-4" style="font-size: 2.0rem;"><b>34</b></div>
                                                <div id="nibp-value3" class="px-4" style="font-size: 2.0rem;"><b>53</b></div>
                                            </div>
                                        </div>

                                    </div>

                                </div> <!-- Graph Panel Container Div End -->
                            </div> <!-- Graph Panel Ends -->

                            <!-- First Panel Row Ends -->

                            <!--Second Row for Admin Panel Begins-->
                            <div class="row">
                                <!--Admin Panel-->
                                <div class="container adminPanel" style=" color: white;
                                                                            padding:10px;
                                                                            background-color: #364FB5;
                                                                            border-radius: 15px;
                                                                            display:none;"
                                    id="adminPanel">
                                    <h2>Admin Panel</h2>
                                    <br>

                                    <select id="drop-down-menu-admin" class="custom-select">
                                        <option value="1">Add Patient</option>
                                        <option value="2">Add Drug/Fluid</option>
                                        <option value="3">Edit Drug Dosage</option>
                                        <option value="4">Edit Fluid Dosage</option>
                                    </select>
                                    <br>


                                    <!--Add patient page toggle under admin -->
                                    <div id="add-patient-page"><br>
                                        <form id="adminPatient-page" method="post" action="addPatient.php">
                                            <div class="row">
                                                <div class="col">
                                                    <label for="name">Patient Name:</label><br>
                                                    <input type="text" id="name" name="name"><br>
                                                    <br>
                                                </div>

                                                <div class="col">
                                                    <label for="procedure">Procedure:</label><br>
                                                    <input type="text" id="procedure" name="procedure"><br>
                                                    <br>
                                                </div>
                                            </div>

                                            <div class="row">
                                                <div class="col">
                                                    <label for="breed">Breed:</label><br>
                                                    <input type="text" id="breed" name="breed"><br>
                                                    <br>
                                                </div>

                                                <div class="col">
                                                    <label for="color">Color:</label><br>
                                                    <input type="text" id="color" name="color"><br>
                                                    <br>
                                                </div>
                                            </div>

                                            <div class="row">
                                                <div class="col">
                                                    <label for="species">Species:</label><br>
                                                    <input type="text" id="species" name="species"><br>
                                                    <br>
                                                </div>

                                                <div class="col">
                                                    <label for="age">Age:</label><br>
                                                    <input type="number" id="age" name="age"><br>
                                                    <br>
                                                </div>
                                            </div>

                                            <div class="row">
                                                <div class="col">
                                                    <label for="gender">Gender:</label><br>
                                                    <input type="text" id="gender" name="gender"><br>
                                                    <br>
                                                </div>

                                                <div class="col">
                                                    <label for="weight">Weight:</label><br>
                                                    <input type="number" id="weight" name="weight"><br>
                                                    <br>
                                                </div>
                                            </div>


                                            <div class="row">
                                                <!--Image upload DropZone -->
                                                <div class="uploader">
                                                    <label>Add a picture of your patient:</label>
                                                    <?php include 'imgDropUpload.php'; ?>
                                                    <br>
                                                </div>
                                            </div>

                                            <div class="row">
                                                <!--Image upload DropZone -->
                                                <div class="uploader">
                                                    <label>Add the csv file:</label>
                                                    <?php include 'csvDropUpload.php'; ?>
                                                    <br>
                                                </div>
                                            </div>

                                            <h5 style="color:#cf3838; margin-bottom: 16px;" id="error-message" aria-live="polite">Error!</h5>

                                            <script src=".\js\imgDrop.js"></script>
                                            <script src=".\js\csvDrop.js"></script>

                                            <input type="hidden" name="user-image" id="user-image" value="">
                                            <input type="hidden" name="csv-upload" id="csv-upload" value="">

                                            <div class="buttons">
                                                <input type="button" class="button_clear" onclick="clearField()" value="Clear Fields">
                                                <input type="submit" class="button_submit" name="adminPatient-page" value="Submit">
                                            </div>
                                            <br>
                                        </form>

                                    </div> <!-- Add Patient Toggle Div End -->

                                    <!--Add drug/fluid page toggle under admin -->
                                    <div id="add-drug-page" style="display:none"><br>
                                        <form id="drug-page" method="post" action="">
                                            <div class="row mb-2">
                                                <div class="col-md-4">
                                                    <label for="drug-name">Drug Name</label>
                                                    <input id="drug-name" class="form-control" type="text" name="drug-name" required>
                                                </div>

                                                <br>

                                                <div class="col-md-4">
                                                    <label for="radio-class">Type</label><br>
                                                    <label><input type="radio" class="radio-class" name="option" value="123"> Drug</label>
                                                    <label><input type="radio" class="radio-class" name="option" value="234"> Fluid</label>
                                                </div>
                                                <br>
                                            </div>

                                            <div class="row mb-2">
                                                <label for="drug-des">Description</label><br>
                                                <textarea id="drug-des" class="form-control" rows="7" name="drug-description"></textarea>
                                            </div>

                                            <br>

                                            <div class="buttons">
                                                <input type="button" class="button_clear" onclick="drugPageClearField()" value="Clear Fields">
                                                <input type="submit" class="button_submit" name="add-drug" value="Submit">
                                            </div>
                                        </form>
                                    </div> <!-- Add Fluid/Drug Div End -->

                                    <!-- Drug Dosage Page -->
                                    <div id="add-drug-dosage-page" style="display:none"><br>
                                        <form id="drug-dosage-page" method="post" action="" autocomplete="off">
                                            <?php
                                            $myquery = "SELECT DrugName From druginfo";
                                            $result = mysqli_query($conn, $myquery);
                                            if ($result = $conn->query($myquery)) {
                                                echo "<select id='menu-drug-dosage' class='drug-dosage-select' name='drug-select'>";
                                                echo "<option>Drug Select Dropdown</option>";
                                                while ($row = $result->fetch_assoc()) {
                                                    echo "<option>" . $row['DrugName'] . "</option>";
                                                }
                                            }
                                            echo "</select>";
                                            echo "<br><br>";
                                            echo "<label>Choose an option:</label><br>
                                                <label><input type='radio' class='radio-class' name='option' value='1'> Add Dosage</label>
                                                <label><input type='radio' class='radio-class' name='option' value='2'> Remove Dosage</label>";
                                            echo "<br>";
                                            ?>

                                            <br>

                                            <div class="col-md-4">
                                                <label for="drug-dose">Dosage</label><br>
                                                <input id="drug-dose" class="form-control" type="text" name="drug-dose">
                                            </div>

                                            <br>

                                            <div class="buttons">
                                                <input type="button" class="button_clear" onclick="drugDosagePageClearField()"
                                                    value="Clear Fields">
                                                <input type="submit" class="button_submit" name="edit-drug-dose" value="Submit">
                                            </div>
                                        </form>
                                    </div> <!-- Drug Dosage Div End -->

                                    <!-- Fluid Dosage Page -->
                                    <div id="add-fluid-dosage-page" style="display:none"><br>
                                        <form id="fluid-dosage-page" method="post" action="" autocomplete="off">
                                            <?php
                                            $myquery = "SELECT FluidName From fluidinfo";
                                            $result = mysqli_query($conn, $myquery);
                                            if ($result = $conn->query($myquery)) {
                                                echo "<select id='menu-fluid-dosage' class='fluid-dosage-select' name='fluid-select'>";
                                                echo "<option>Fluid Select Dropdown</option>";
                                                while ($row = $result->fetch_assoc()) {
                                                    echo "<option>" . $row['FluidName'] . "</option>";
                                                }
                                            }
                                            echo "</select>";
                                            echo "<br><br>";
                                            echo "<label>Choose an option:</label><br>
                                                <label><input type='radio' class='radio-class' name='option' value='3'> Add Dosage</label>
                                                <label><input type='radio' class='radio-class' name='option' value='4'> Remove Dosage</label>";
                                            echo "<br>";
                                            ?>

                                            <br>

                                            <div class="col-md-4">
                                                <label for="fluid-dose">Dosage</label><br>
                                                <input id="fluid-dose" class="form-control" type="text" name="fluid-dose">
                                            </div>

                                            <br>

                                            <div class="buttons">
                                                <input type="button" class="button_clear" onclick="fluidDosagePageClearField()" value="Clear Fields">
                                                <input type="submit" class="button_submit" name="edit-fluid-dose" value="Submit">
                                            </div>
                                        </form>
                                    </div> <!-- Fluid Dosage Div End -->
                                </div> <!-- Admin Panel Div End -->
                            </div> <!-- Admin Panel Row Div End -->
                        </div> <!-- Main Panel Row Div End -->
                    </div> <!-- Container Div End -->
                </div> <!-- Simulation Div End -->
            </div> <!-- Content Div End -->
        </div> <!-- Wrapper Div End -->

</body>
<script src="js/ecg.js"></script>
<script src="js/spo2.js"></script>
<script src="js/etco2.js"></script>
<script src="js/Simulation.js"></script>
<script src="js/DrugManager.js"></script>
<script src="js/Event.js"></script>
<script src="js/main.js"></script>

</html>