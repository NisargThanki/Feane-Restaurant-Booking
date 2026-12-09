<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: access");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type,Access-Control-Allow-Headers, Authorization, X-Requested-With");
include("connect.php");

$table_date=$_REQUEST['table_date'];
$table_time=$_REQUEST['table_time'];
$table_capacity=$_REQUEST['table_capacity'];
$table_name=$_REQUEST['table_name'];
$booking_id=$_REQUEST['edit'];
$show="INSERT INTO table_book(table_capacity,table_title) VALUES('$table_capacity','$table_title')";
$ex=mysqli_query($conn,$show);

$json_array = array();
if ($ex) {
    while ($row = mysqli_fetch_assoc($ex)) {
        $json_array[] = $row;
    }
    echo json_encode($json_array);
} else {
    $result = ["msg" => "Try Again"];
    echo json_encode($result);
}     

?>