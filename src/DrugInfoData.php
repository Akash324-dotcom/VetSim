<!--Gets Drug information based on chosen dropdown-->
<?php
    require_once 'serverlogin.php';
    $DrugIDSelected = $_POST['DrugID'];

    $query = "SELECT * FROM druginfo where DrugID =$DrugIDSelected; ";
    $result = $conn->query($query);
if (mysqli_num_rows($result) > 0) {
    $row = mysqli_fetch_assoc($result);
    $drug_id = $row['DrugID'];
    $drug_name = $row['DrugName'];
    $drug_des = $row['Description'];
    echo <<<FUHZEN
                <p>$drug_des</p>
            FUHZEN;
} else {
    echo "<p>No Drug selected<p";
}
    $conn->close();
?>
