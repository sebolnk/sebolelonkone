<?php
$conn = new mysqli("localhost","root","","tupperware_db");

if($conn->connect_error){
    die("Connection failed");
}
?>